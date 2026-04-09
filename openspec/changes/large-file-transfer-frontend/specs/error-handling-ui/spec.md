## ADDED Requirements

### Requirement: Network error display
The system SHALL display a clear error message when network errors occur during upload.

#### Scenario: Network timeout error
- **WHEN** a chunk upload fails due to network timeout
- **THEN** system displays error message: "Network timeout. Please check your connection and try again."
- **THEN** system shows error icon
- **THEN** system provides a retry button

#### Scenario: Connection refused error
- **WHEN** server is unreachable
- **THEN** system displays error message: "Cannot connect to server. Please check if the server is running."
- **THEN** system shows error icon
- **THEN** system provides a retry button

### Requirement: File size limit error
The system SHALL display an error message when the selected file exceeds the 1GB limit.

#### Scenario: File exceeds 1GB
- **WHEN** user selects a file larger than 1GB
- **THEN** system displays error message: "File size exceeds 1GB limit. Please select a smaller file."
- **THEN** system shows warning icon
- **THEN** system disables the upload button
- **THEN** system clears the selected file

#### Scenario: File at exactly 1GB
- **WHEN** user selects a file exactly 1GB in size
- **THEN** system does not show an error
- **THEN** system enables the upload button

### Requirement: Merge failure error
The system SHALL display an error message when file merge operation fails.

#### Scenario: Merge chunk incomplete error
- **WHEN** server reports merge failure due to incomplete chunks
- **THEN** system displays error message: "Merge failed: Not all chunks were uploaded. Please try uploading again."
- **THEN** system shows error icon
- **THEN** system provides a retry button

#### Scenario: Merge server error
- **WHEN** server reports internal error during merge
- **THEN** system displays error message: "Server error occurred during merge. Please try again."
- **THEN** system shows error icon
- **THEN** system provides a retry button

### Requirement: Error state styling
The system SHALL style error messages with appropriate visual indicators.

#### Scenario: Error message styling
- **WHEN** an error is displayed
- **THEN** error message has a red or warning color background
- **THEN** error message has appropriate icon (warning, error, info)
- **THEN** error message is clearly visible and readable

### Requirement: Error dismissal
The system SHALL allow users to dismiss error messages.

#### Scenario: Dismiss error message
- **WHEN** user clicks a close button on an error message
- **THEN** system hides the error message
- **THEN** system clears the error state

### Requirement: Multiple errors
The system SHALL handle multiple error messages gracefully.

#### Scenario: Multiple errors occur
- **WHEN** multiple errors occur during upload
- **THEN** system displays errors in sequence or as a list
- **THEN** most recent error is prominently displayed
- **THEN** user can dismiss individual errors or all errors

### Requirement: Server validation error
The system SHALL display errors returned by the server.

#### Scenario: Server returns validation message
- **WHEN** server returns a validation error (e.g., 422)
- **THEN** system displays the error message from server response
- **THEN** system shows error icon
- **THEN** system provides a retry button

### Requirement: Retry functionality
The system SHALL provide a way for users to retry failed operations.

#### Scenario: Retry on network error
- ****WHEN** user clicks retry after a network error
- **THEN** system attempts to retry the failed operation
- **THEN** system shows loading state during retry
