rm -rf GitDemo GitDemoRemote.git
git init --bare GitDemoRemote.git
git init GitDemo
cd GitDemo
git config user.name "John Doe"
git config user.email "john.doe@example.com"
git remote add origin ../GitDemoRemote.git
echo "Welcome to Git" > welcome.txt
git add welcome.txt
git commit -m "Initial commit with welcome.txt"
touch error.log
mkdir -p log
touch log/debug.log
echo "*.log" > .gitignore
echo "log/" >> .gitignore
git add .gitignore
git commit -m "Add .gitignore to ignore log files and folders"
git branch GitNewBranch
git checkout GitNewBranch
echo "New branch file content" > branchfile.txt
git add branchfile.txt
git commit -m "Commit changes in GitNewBranch"
git checkout master
git merge GitNewBranch
git branch -d GitNewBranch
git branch GitWork
git checkout GitWork
echo "<hello>branch</hello>" > hello.xml
git add hello.xml
git commit -m "Add hello.xml on GitWork"
git checkout master
echo "<hello>master</hello>" > hello.xml
git add hello.xml
git commit -m "Add hello.xml on master"
git merge GitWork || true
echo "<hello>merged</hello>" > hello.xml
git add hello.xml
git commit -m "Resolve conflict in hello.xml"
echo "*.orig" >> .gitignore
git add .gitignore
git commit -m "Ignore backup orig files"
git branch -d GitWork
git push -u origin master
git pull origin master
