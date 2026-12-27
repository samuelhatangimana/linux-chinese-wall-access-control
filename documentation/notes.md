# Implementation and limits

The original Bash script expects an isolated Linux lab with three existing accounts (alice, bob, charlie), ACL support, setfacl and flock. Each company has a root-owned secret.txt under /company_data/cocacola, /company_data/pepsi or /company_data/redbull. History is stored under /var/lib/chinesewall. The root-owned audit file is /var/log/chinesewall.log. Protect the history directory with mode 700 and individual history and log files with 600.

This design models one conflict class. Each consultant gets one choice across the three companies. It does not implement the full Chinese Wall write policy. The script is an administrator tool and must not be exposed as an unrestricted self-service command.

The original script attempts rollback for new choices. It cannot guarantee an atomic update across permissions, history and logging. Some setup errors exit before logging. Root can change local files. The log records script decisions, not every direct file read.

For a later version I would separate administrative duties, protect audit records on a separate system and validate all fields before recording rejected input.
