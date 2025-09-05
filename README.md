# MAST5212_React_Tutorials
Code done in tutorial sessions of MAST5212

MyReactNativeApp
  This application was used to demonstrate how to get your application up and running and the commands required to do so:
  Step 1: Create a folder where you store your react code in your file explorer.
  Step 2: In VS code install React Native extension
  Step 3: In VS Code open the folder you created in step 1
  Step 4: Open your terminal in VS code and paste the following command
          Command: npx create-expo-app -t expo-template-blank-typescript
          Give your app a name
  Step 6: cd intp your application 
  Step 7: run this command: npx expo start (ensure your virtual android device is running or bluestacks is connected)

  MyReactNativeTut:
    This application showcases some the features you will need in part 1 and somewhat of part 2
    run this command in terminal to fix the redline under your imports
      Command: npm install @react-native-picker/picker

Github sumbmission using cmd:
  For git submission after git init create git ignore file:

1. git init
2. git status
4. git add .
5. git status
6. git commit -m FirstCommitt
7. git branch -M main
8. git remote add origin --link to repo--
9. git pull origin main --allow-unrelated-histories --no-edit
10. git push -u origin main

For your second commit after you have made changes locally run these command.
  1. git status → see what changed.
  2. git add . → stage changes.
  3. git commit -m "message" → commit locally.
  4. git push → update GitHub.

For git ignore file in powershell run paste this code into your powershell ensure that you are in the folder of repository that you are submitting:
@"
# React / React Native
node_modules/
npm-debug.log*
yarn-debug.log*
yarn-error.log*
.expo/
.expo-shared/
android/.gradle/
android/app/build/
ios/Pods/
ios/build/
*.iml
.idea/
.vscode/
.DS_Store
.env
"@ | Set-Content -Encoding utf8 .gitignore
