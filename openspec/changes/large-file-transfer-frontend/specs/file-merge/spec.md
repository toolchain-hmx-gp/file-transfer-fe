## ADDED Requirements

### Requirement: Initiate file merge
The system SHALL request the server to merge all uploaded file chunks after all chunks are successfully uploaded.

#### Scenario: Successful merge request
- **WHEN** all chunks have been uploaded successfully
- **THEN** system sends POST request to /api/file/merge with:
  - fileName: original file name
  - totalChunks: total number of chunks
- **THEN** system waits for server response

### Requirement: Merge success handling
The system SHALL handle successful file merge response.

#### Scenario: Merge completes successfully
- **WHEN** server returns success response (code: 200)
- **THEN** system extracts fileUrl and fileSize from response data
- **THEN** system displays success message: "File merged successfully"
- **THEN** system provides download link using the fileUrl
- **THEN** system adds the file to upload history

### Requirement: Merge error handling
The system SHALL handle file merge errors and provide user feedback.

#### Scenario: Merge fails with 404
- **WHEN** server returns 404 error
- **THEN** system displays error message: "Merge failed: Chunks not found or incomplete"
- **THEN** system sets upload state to "failed"
- **THEN** system allows user to retry or cancel

#### Scenario: Merge fails with 400
- **WHEN** server returns 400 error
- **THEN** system displays error message: "Merge failed: Invalid request"
- **THEN** system sets upload state to "failed"

#### Scenario: Merge fails with 500
- **WHEN** server returns 500 error
- **THEN** system displays error message: "Merge failed: Server error"
- **THEN** system sets upload state to "failed"
- **THEN** system suggests user to retry

### Requirement: Merge cancellation
The system SHALL support cancelling the merge operation if upload is cancelled.

#### Scenario: Cancel before merge
- **WHEN** user cancels upload before merge request is sent
- **THEN** system does not send merge request
- **THEN** system cleans up temporary upload state

### Requirement: File URL generation
The system SHALL generate a proper download URL from the merged file response.

#### Scenario: Generate download URL
- **WHEN** merge response contains fileUrl
- **THEN** system uses the provided fileUrl for download
- **THEN** system creates a clickable download link

### Requirement: File size display
The system SHALL display the final file size after successful merge.

#### Scenario: Display file size
- **WHEN** merge response contains fileSize
- **THEN** system displays file size in human-readable format (KB, MB, GB)
- **THEN** system adds file size to upload history record
