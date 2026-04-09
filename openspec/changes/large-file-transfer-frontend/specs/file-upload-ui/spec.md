## ADDED Requirements

### Requirement: File selection
The system SHALL provide a file selection button that allows users to select a single file from their local file system.

#### Scenario: User selects a valid file
- **WHEN** user clicks the file selection button and chooses a file
- **THEN** system displays the file name, size, and type
- **THEN** system enables the upload button

#### Scenario: User cancels file selection
- **WHEN** user cancels the file selection dialog
- **THEN** system remains in no-file-selected state
- **THEN** upload button remains disabled

### Requirement: File size validation
The system SHALL validate that the selected file does not exceed the maximum allowed size (1GB).

#### Scenario: File size within limit
- **WHEN** user selects a file with size less than or equal to 1GB
- **THEN** system displays the file size in human-readable format
- **THEN** system does not show any error message

#### Scenario: File exceeds size limit
- **WHEN** user selects a file with size greater than 1GB
- **THEN** system displays an error message: "File size exceeds 1GB limit"
- **THEN** system disables the upload button
- **THEN** system clears the selected file

### Requirement: File information display
The system SHALL display the selected file's name, size, and type in a clear, readable format.

#### Scenario: File information displayed
- **WHEN** a file is successfully selected and validated
- **THEN** system displays file name (truncated if too long, max 50 characters)
- **THEN** system displays file size in KB, MB, or GB as appropriate
- **THEN** system displays file extension as file type

### Requirement: Upload initiation
The system SHALL allow users to start uploading the selected file by clicking an upload button.

#### Scenario: User starts upload
- **WHEN** user clicks the upload button with a valid file selected
- **THEN** system initiates the chunked upload process
- **THEN** system disables the upload button during upload
- **THEN** system displays the upload progress bar

#### Scenario: No file selected
- **WHEN** user clicks the upload button without selecting a file
- **THEN** system displays a提示 message: "Please select a file first"

### Requirement: Upload progress display
The system SHALL display the upload progress showing current chunk number and total chunks.

#### Scenario: Progress updates during upload
- **WHEN** a chunk upload is completed
- **THEN** system updates the progress bar to reflect current chunk / total chunks
- **THEN** system displays percentage completion

#### Scenario: Upload completes
- **WHEN** all chunks are successfully uploaded and merged
- **THEN** progress bar shows 100% completion
- **THEN** system displays success message: "File uploaded successfully"
- **THEN** system re-enables the upload button

### Requirement: Pause/Resume upload UI
The system SHALL provide pause and resume upload buttons for future functionality development.

#### Scenario: Pause button displayed
- **WHEN** upload is in progress
- **THEN** system displays a pause button
- **THEN** pause button is disabled (functionality not implemented)

#### Scenario: Resume button displayed
- **WHEN** upload is paused (hypothetical state)
- **THEN** system displays a resume button
- **THEN** resume button is disabled (functionality not implemented)

### Requirement: Cancel upload
The system SHALL allow users to cancel an ongoing upload.

#### Scenario: User cancels upload
- **WHEN** user clicks the cancel button during upload
- **THEN** system stops uploading remaining chunks
- **THEN** system displays cancellation message
- **THEN** system re-enables the upload button
- **THEN** system clears the selected file

### Requirement: Upload success indication
The system SHALL display a clear success message when the upload completes successfully.

#### Scenario: Upload successful
- **WHEN** file merge operation returns success
- **THEN** system displays success message with check icon
- **THEN** system shows the uploaded file URL for download
- **THEN** system adds the upload to the history list

### Requirement: Empty state display
The system SHALL display an empty state when no file is selected.

#### Scenario: Initial page load
- **WHEN** user first visits the upload page
- **THEN** system displays "No file selected" message
- **THEN** system shows a file selection button
- **THEN** upload button is disabled
