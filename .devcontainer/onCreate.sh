#!/bin/bash

# Install common starship.rs
curl -sS https://starship.rs/install.sh | sh -s -- --force

# Install Google Cloud SDK
# https://cloud.google.com/sdk/docs/install#deb
sudo apt-get update -y

sudo apt-get install -y apt-transport-https ca-certificates gnupg curl

curl https://packages.cloud.google.com/apt/doc/apt-key.gpg | sudo gpg --dearmor -o /usr/share/keyrings/cloud.google.gpg

echo "deb [signed-by=/usr/share/keyrings/cloud.google.gpg] https://packages.cloud.google.com/apt cloud-sdk main" | sudo tee -a /etc/apt/sources.list.d/google-cloud-sdk.list

sudo apt-get update -y && sudo apt-get install -y google-cloud-cli
