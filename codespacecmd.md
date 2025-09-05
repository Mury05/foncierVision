 ````bash
-------- Installer le SDK Android
sudo apt update
sudo apt install -y wget unzip openjdk-17-jdk
wget https://dl.google.com/android/repository/commandlinetools-linux-11076708_latest.zip -O cmdline-tools.zip
unzip cmdline-tools.zip
sudo mkdir -p /opt/android-sdk/cmdline-tools
sudo mv cmdline-tools /opt/android-sdk/cmdline-tools/latest
sudo chown -R $USER:$USER /opt/android-sdk

---------Définir les variables d’environnement
export ANDROID_HOME=/opt/android-sdk
export PATH=$PATH:$ANDROID_HOME/cmdline-tools/latest/bin
export PATH=$PATH:$ANDROID_HOME/platform-tools

source ~/.bashrc

------------Installer les composants SDK nécessaires
yes | sdkmanager --licenses
sdkmanager "platform-tools" "platforms;android-34"

-----------Vérifier l’installation
adb --version

----------Installer Java (requis par le SDK) :
sudo apt update
sudo apt install -y openjdk-17-jdk wget unzip


-----------Télécharger et installer les outils en ligne de commande Android :
wget https://dl.google.com/android/repository/commandlinetools-linux-11076708_latest.zip -O cmdline-tools.zip
unzip cmdline-tools.zip
sudo mkdir -p /opt/android-sdk/cmdline-tools
sudo mv cmdline-tools /opt/android-sdk/cmdline-tools/latest
sudo chown -R $USER:$USER /opt/android-sdk