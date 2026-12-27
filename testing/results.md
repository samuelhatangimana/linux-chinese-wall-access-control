# Recorded results

These observations come from the original report.

| Check | Observation |
|---|---|
| Before access was granted | All three consultants received Permission denied on their initial file checks. |
| Alice | Coca-Cola granted. Pepsi and Red Bull denied. |
| Bob | Pepsi granted. Coca-Cola denied through the script and on direct read. |
| Charlie | No prior choice. Red Bull granted and saved. Direct read succeeded. |
| Alice opens Pepsi directly | Linux returned Permission denied. |
| Alice appends to the log | Permission denied. |
| Unknown account | The log recorded a denial for unknownuser requesting Pepsi. |
| Repeat requests | The audit record includes repeated grants. |

The automated tests exercise the browser policy separately. They do not replay Linux ACL operations.
