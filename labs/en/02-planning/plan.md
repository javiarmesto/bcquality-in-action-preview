# BRI-02 · Proposed implementation of Add Comment

Draft for review before development. Start on page 50913 with an existing incident.

1. Replace the AddComment message on the card with a text entry dialog. Allow up to 2,048 characters and confirm with OK.
2. On OK, pass the current record and text to BRI Incident Management.AddComment. Keep the existing comment table conventions for author and timestamp.
3. Refresh the card on return so the Comments pane displays the new note. Keep the link by incident number.
4. Build the extension. In a test company, open “Grinder not working” as the workshop user, enter “Customer waiting for the spare part” and confirm. Check the note appears and remains visible after reopening the card.

The change is ready when a technician can record a call without leaving the card.
