Remove-Item Env:\GITHUB_TOKEN -ErrorAction Ignore
gh repo create TalentLens --public --source=. --remote=origin --push
