<?php
declare(strict_types=1);
// A prepared change must cost the size of the change, not the size of the site: unchanged bulk media is shared with the
// staging tree (hardlinks), hashed through a stat-keyed cache, and never counted as retained bytes.
require_once dirname(__DIR__) . '/engine/bootstrap.php';
use VoxelSite\Agent\{ActorPolicy, AuthoringBriefService, BriefStore, ChangeSetService, ChangeSetStore, ChangeSetExecutor, ContextService,
    CredentialService, OperationActor, OperationStore, WorkspaceFiles};
use VoxelSite\{Database, Migrator, Settings, SiteWorkspace};
function scaleCheck(bool $ok,string $label):void { if (!$ok) { fwrite(STDERR,"FAIL {$label}\n");exit(1); } echo "PASS {$label}\n"; }
$root=sys_get_temp_dir().'/vs-scalable-'.bin2hex(random_bytes(6));
foreach (['draft/assets/images','live/assets/data','private'] as $dir) mkdir($root.'/'.$dir,0700,true);
$root=realpath($root);
foreach (['logDir'=>$root.'/private','initialized'=>true] as $property=>$value) (new ReflectionProperty(\VoxelSite\Logger::class,$property))->setValue(null,$value);
foreach (['VS_TEST_PREVIEW_DIR'=>$root.'/draft','VS_TEST_DOC_ROOT'=>$root.'/live','VS_TEST_ASSETS_DIR'=>$root.'/live/assets',
    'VS_TEST_WORKSPACE_STATE_DIR'=>$root.'/private/workspace','VS_TEST_MUTATION_LOCK'=>$root.'/private/site.lock',
    'VS_TEST_REVISIONS_DIR'=>$root.'/private/revisions'] as $key=>$value) putenv($key.'='.$value);
$db=Database::getInstance($root.'/private/studio.db');
(new Migrator($db,new Settings($db)))->run();
$db->insert('users',['email'=>'fixture@example.invalid','password_hash'=>'not-a-login','name'=>'Fixture','role'=>'owner','created_at'=>now(),'updated_at'=>now()]);
$db->update('site_workspace_state',['format'=>2],'id = 1');
file_put_contents($root.'/draft/.htaccess',SiteWorkspace::ACCESS_MARKER."\nRequire all denied\nDeny from all\n");
file_put_contents($root.'/live/assets/data/site.json','{"name":"Published fixture"}');
$fixture=__DIR__.'/fixtures/mcp/site-lifecycle/site';
copy($fixture.'/assets/images/workshop.png',$root.'/draft/assets/images/workshop.png');
$workspace=new SiteWorkspace($db,$root.'/draft',$root.'/live',$root.'/private/workspace',$root.'/live/assets');
$policy=new ActorPolicy($db);
$owner=new OperationActor('user',1,null,[],'studio_configured',null);
$key=(new CredentialService($db))->create($owner,1,'edit','Fixture author',null);
$actor=$policy->fromCredential($key['id']);
$briefStore=new BriefStore($db,$policy);
$briefs=new AuthoringBriefService(new ContextService($db,$policy,$workspace),$briefStore);
$store=new ChangeSetStore($db,$policy,$root.'/private/changes');
$service=new ChangeSetService($db,$policy,$workspace,$briefStore,$store);
$executor=new ChangeSetExecutor($db,$policy,$workspace,$store,new OperationStore($db,$policy,$workspace->mutationLockPath()),3);
$apply=function (array $ops,string $id) use ($briefs,$actor,$service,$executor,$workspace,$store) {
    $brief=$briefs->create($actor,['request_id'=>'brief-'.$id,'action'=>'edit_page']);
    $review=$service->prepare($actor,(object)['request_id'=>'prepare-'.$id,'base_draft_version'=>'draft:'.$workspace->status()['draft_version'],
        'brief_id'=>$brief['brief_id'],'summary'=>'Scaling fixture '.$id,'operations'=>$ops]);
    $row=$store->get($actor,$review['change_set_id']);
    $result=$executor->apply($actor,(object)['change_set_id'=>$row['id'],'digest'=>$review['digest'],'operation_id'=>'apply-'.$id]);
    for ($i=0;$result['status']==='applying' && $i<20;$i++) $result=$executor->continue($actor,'apply-'.$id,$result['checkpoint']);
    return [$review,$row,$result];
};
// 1. A site with pages and one real image.
$ops=[];
foreach (SiteWorkspace::inventory($fixture)['files'] as $path=>$metadata) {
    if ($path==='assets/images/workshop.png') continue;
    $content=file_get_contents($fixture.'/'.$path);
    $ops[]=in_array($path,['assets/data/memory.json','assets/data/design-intelligence.json'],true)
        ? (object)['type'=>'merge','path'=>$path,'expected_hash'=>null,'delta'=>(object)['set'=>json_decode($content),'remove'=>[]]]
        : (object)['type'=>'create','path'=>$path,'expected_hash'=>null,'content'=>$content];
}
[, , $created]=$apply($ops,'create');
scaleCheck($created['status']==='succeeded','The fixture site is created');
// 2. Bulk media that must not be copied: 6 MB of incompressible bytes in three files.
mt_srand(11);
foreach (['one','two','three'] as $name) {
    $bytes=''; for ($i=0;$i<2*1024*1024/4;$i++) $bytes.=pack('N',mt_rand());
    file_put_contents($root.'/draft/assets/images/'.$name.'.jpg',$bytes);
}
$bulk=['assets/images/one.jpg','assets/images/two.jpg','assets/images/three.jpg'];
$inventory=WorkspaceFiles::read($workspace);
$expected=WorkspaceFiles::hashes($inventory);
scaleCheck(WorkspaceFiles::treeHashes($workspace)===$expected,'Tree hashes equal the hashes of a full read');
scaleCheck(WorkspaceFiles::treeHashes($workspace)===$expected,'A second pass through the stat cache gives the same hashes');
// 3. Changing bulk bytes without changing the size is still seen, because the modification time changes.
$victim=$root.'/draft/assets/images/one.jpg';
$bytes=file_get_contents($victim); $bytes[0]=$bytes[0]==="\x00"?"\x01":"\x00";
file_put_contents($victim,$bytes); touch($victim,time()+30);
$changedHashes=WorkspaceFiles::treeHashes($workspace);
scaleCheck($changedHashes['assets/images/one.jpg']===hash('sha256',$bytes) && $changedHashes!==$expected,'A same-size change to bulk media invalidates its cached hash');
$expected=$changedHashes;
// 4. A small text edit: the review lists only what changed, and bulk media costs nothing to retain.
$page=array_values(array_filter(array_keys($inventory),fn($p)=>preg_match('~^[a-z-]+\.php$~',$p)))[0];
$pageBytes=file_get_contents($root.'/draft/'.$page);
[$review,$row,$result]=$apply([(object)['type'=>'replace','path'=>$page,'expected_hash'=>hash('sha256',$pageBytes),'content'=>$pageBytes."\n<!-- scaled -->\n"]],'edit');
scaleCheck($result['status']==='succeeded','The text edit applies');
$changedPaths=array_column($review['files'],'path');
scaleCheck(!array_intersect($changedPaths,$bulk),'The review does not list unchanged bulk media');
$retained=(int)$db->scalar('SELECT staged_bytes FROM agent_change_sets WHERE id = ?',[$row['id']]);
scaleCheck($retained<2*1024*1024,'Retained bytes do not include the 6 MB of unchanged media ('.$retained.' bytes)');
if (function_exists('link')) {
    $staged=$store->stagingRoot($row['id']).'/draft/assets/images/two.jpg';
    scaleCheck(is_file($staged) && fileinode($staged)===fileinode($root.'/draft/assets/images/two.jpg'),'Staged bulk media is a hardlink of the draft file');
}
scaleCheck(WorkspaceFiles::treeHashes($workspace)===WorkspaceFiles::hashes(WorkspaceFiles::read($workspace)),'After apply the tree hashes still equal a full read');
foreach ($bulk as $path) scaleCheck(hash_file('sha256',$root.'/draft/'.$path)===$expected[$path],'Unchanged bulk media keeps its bytes: '.$path);
// 5. Without fixed limits a site may pass the old 500 files and 32 MiB: 600 more pages and 40 MiB of media.
if (\VoxelSite\Capacity::OFF) {
    $template=file_get_contents($root.'/draft/'.$page);
    for ($i=0;$i<600;$i++) file_put_contents($root.'/draft/landing-'.sprintf('%04d',$i).'.php',$template."\n<!-- ".$i." -->\n");
    for ($n=0;$n<5;$n++) {
        $bytes='';for ($i=0;$i<8*1024*1024/4;$i++) $bytes.=pack('N',mt_rand());
        file_put_contents($root.'/draft/assets/images/big-'.$n.'.jpg',$bytes);
    }
    $big=WorkspaceFiles::read($workspace);
    scaleCheck(count($big)>500 && array_sum(array_map('strlen',$big))>32*1048576,'A draft of '.count($big).' files and '.intdiv(array_sum(array_map('strlen',$big)),1048576).' MiB is accepted');
    scaleCheck(WorkspaceFiles::treeHashes($workspace)===WorkspaceFiles::hashes($big),'Tree hashes equal a full read above the old limits');
    $pageBytes=file_get_contents($root.'/draft/'.$page);
    [$review3,$row3,$result3]=$apply([(object)['type'=>'replace','path'=>$page,'expected_hash'=>hash('sha256',$pageBytes),'content'=>$pageBytes."\n<!-- large -->\n"]],'large');
    scaleCheck($result3['status']==='succeeded','A change applies to a site above the old limits');
    scaleCheck(count(array_column($review3['files'],'path'))<=3 && !array_intersect(array_column($review3['files'],'path'),$bulk),'The review lists only the changed files');
    scaleCheck(WorkspaceFiles::treeHashes($workspace)===WorkspaceFiles::hashes(WorkspaceFiles::read($workspace)),'After apply the hashes are still exact');
    scaleCheck((int)$db->scalar('SELECT COUNT(*) FROM pages')>=600,'The page registry knows the added pages ('.(int)$db->scalar('SELECT COUNT(*) FROM pages').')');
    // 6. A 3 GB film in the draft is never read into PHP memory (memory_limit is '.ini_get('memory_limit').'): not to review a text change,
    //    not to apply it, not to publish it.
    $film=$root.'/draft/assets/images/film.mp4';
    $handle=fopen($film,'w'); fseek($handle,3*1024*1024*1024-1); fwrite($handle,"\0"); fclose($handle);
    $peak=memory_get_peak_usage(true);
    $pageBytes=file_get_contents($root.'/draft/'.$page);
    [$review4,$row4,$result4]=$apply([(object)['type'=>'replace','path'=>$page,'expected_hash'=>hash('sha256',$pageBytes),'content'=>$pageBytes."\n<!-- film -->\n"]],'film');
    scaleCheck($result4['status']==='succeeded','A text change is reviewed and applied on a site with a 3 GB film');
    $paths4=array_column($review4['files'],'path');
    scaleCheck(!in_array('assets/images/film.mp4',$paths4,true) && !array_intersect($paths4,$bulk),'The review lists the changed files, not the film or other media ('.implode(', ',$paths4).')');
    scaleCheck(memory_get_peak_usage(true)-$peak<96*1048576,'Reviewing and applying it needed under 96 MiB of extra PHP memory ('.round((memory_get_peak_usage(true)-$peak)/1048576).' MiB)');
    scaleCheck(filesize($film)===3*1024*1024*1024 && (int)$db->scalar('SELECT staged_bytes FROM agent_change_sets WHERE id = ?',[$row4['id']])<2*1024*1024,'The film is untouched and its bytes are not counted as retained');
}
echo "OK\n";
