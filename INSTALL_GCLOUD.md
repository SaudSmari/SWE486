# Installing Google Cloud SDK on Windows

## Method 1: Using the Installer (Recommended)

1. **Download the Google Cloud SDK installer:**
   - Visit: https://cloud.google.com/sdk/docs/install
   - Download the Windows installer

2. **Run the installer:**
   - Run the downloaded `.exe` file
   - Follow the installation wizard
   - Make sure to check "Add Cloud SDK to PATH" during installation

3. **Restart your terminal/PowerShell** after installation

4. **Initialize gcloud:**
   ```powershell
   gcloud init
   ```

5. **Verify installation:**
   ```powershell
   gcloud --version
   ```

## Method 2: Using PowerShell (Alternative)

1. **Download and extract:**
   ```powershell
   # Create a directory for Cloud SDK
   New-Item -ItemType Directory -Force -Path "$env:ProgramFiles\Google\Cloud SDK"
   
   # Download the SDK
   Invoke-WebRequest -Uri "https://dl.google.com/dl/cloudsdk/channels/rapid/GoogleCloudSDKInstaller.exe" -OutFile "$env:TEMP\GoogleCloudSDKInstaller.exe"
   
   # Run installer
   Start-Process -FilePath "$env:TEMP\GoogleCloudSDKInstaller.exe" -Wait
   ```

2. **Add to PATH manually (if needed):**
   - Add `C:\Program Files (x86)\Google\Cloud SDK\google-cloud-sdk\bin` to your system PATH
   - Restart PowerShell

## After Installation

1. **Login to Google Cloud:**
   ```powershell
   gcloud auth login
   ```

2. **Set your project:**
   ```powershell
   gcloud config set project YOUR_PROJECT_ID
   ```

3. **Enable App Engine:**
   ```powershell
   gcloud app create --region=us-central
   ```

4. **Deploy your app:**
   ```powershell
   gcloud app deploy
   ```

