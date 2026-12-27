# Can a consultant read a competitor’s file?

Samuel Hatangimana · CMU-Africa · Linux access control

I tested the Chinese Wall model using three consultants and three competing companies. I wanted to check whether the decision made by my Bash script was also enforced when someone opened a file directly.

![Decision process](architecture/decision.svg)

[Try the live demo](https://samuelhatangimana.github.io/linux-chinese-wall-access-control/) · [My portfolio](https://samuelhatangimana.github.io/)

## Try the demo locally

Open index.html in a browser. Select Alice and request Coca-Cola, then Pepsi. Try Pepsi as Bob. Watch how the first choice affects each consultant separately. The browser demo illustrates decisions only. Its log is temporary. Run `node testing/policy.test.js` to test the decision logic.

## What I did in Linux

I started with root-owned company directories (700) and files (600). I used an administrator-run script to manage read access. The administrator supplies the consultant’s username. The script does not authenticate the person making a request.

I used a file lock to serialize decisions. For an approved request, I granted directory traversal on the parent, read and traversal on the selected directory, and read-only access to the selected file. I saved the first choice in a protected file and logged decisions with timestamps.

[Recorded tests](testing/results.md) · [Implementation notes](documentation/notes.md)

## What I learned

Checking the script’s message was only the first step. When I tried opening the competing file as Alice, Linux denied access. That was the test that showed the file permissions were doing their part.

## Scope

The guided sequence is an illustration based on the report. It uses fresh browser timestamps. The original graded submission and terminal screenshots are kept separately. The decision diagram and browser simulation cover one conflict class and read access only.

Run `node testing/replay.test.js` for a simulated interaction test. This test uses a small in-memory DOM and does not verify visual layout.
