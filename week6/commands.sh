git --version
git config --global user.name "John Doe"
git config --global user.email "john.doe@example.com"
git config --list
alias notepad++='"/c/Program Files/Notepad++/notepad++.exe"'
git config --global core.editor "notepad++"
git config --global -e
git init GitDemo
cd GitDemo
ls -a
echo "Welcome to Git" > welcome.txt
ls
cat welcome.txt
git status
git add welcome.txt
git commit -m "Initial commit with welcome.txt"
git status
touch error.log
mkdir log
touch log/debug.log
echo "*.log" > .gitignore
echo "log/" >> .gitignore
git status
git add .gitignore
git commit -m "Add .gitignore to ignore log files and folders"
git status
git branch GitNewBranch
git branch -a
git checkout GitNewBranch
echo "New branch file content" > branchfile.txt
git add branchfile.txt
git commit -m "Commit changes in GitNewBranch"
git status
git checkout master
git diff master GitNewBranch
git difftool --tool=p4merge master GitNewBranch
git merge GitNewBranch
git log --oneline --graph --decorate
git branch -d GitNewBranch
git status
git branch GitWork
git checkout GitWork
echo "<hello>branch</hello>" > hello.xml
git status
git add hello.xml
git commit -m "Add hello.xml on GitWork"
git checkout master
echo "<hello>master</hello>" > hello.xml
git add hello.xml
git commit -m "Add hello.xml on master"
git log --oneline --graph --decorate --all
git diff GitWork
git difftool --tool=p4merge master GitWork
git merge GitWork
echo "<hello>merged</hello>" > hello.xml
git add hello.xml
git commit -m "Resolve conflict in hello.xml"
git status
echo "*.orig" >> .gitignore
git add .gitignore
git commit -m "Ignore backup orig files"
git branch -a
git branch -d GitWork
git log --oneline --graph --decorate
git pull origin master
git push origin master
