# BRI-03 · Storing the API key for incident exports

The maintenance provider issues an API key that an administrator can rotate. A future background process will export incidents from multiple companies. A shared provider account is still an open question.

This PR proposes where to persist the key. It changes only the sales setup table extension. The setup page and export job are separate work items. No credential value is supplied.
