# ORYN AI Capture Implementation

## Overview

This document outlines the implementation of the AI Capture layer for ORYN, enabling smart processing of work messages through AI while maintaining backward compatibility with the existing local parser.

## Key Features Implemented

1. **AI Processing Pipeline**:
   - Server-side endpoint at `/api/ai-capture`
   - Zod schema validation for AI responses
   - Fallback to local parser on errors
   - Safe handling of PII (no logging of raw messages)

2. **Enhanced Capture Experience**:
   - Visual indicators for AI processing state
   - Error handling with graceful fallback
   - Improved user feedback during AI processing

3. **Data Safety**:
   - All sensitive data is processed securely
   - Raw messages are not logged
   - Only structured data and metadata are recorded
   - Error logging focuses on system diagnostics

## Technical Architecture

### 1. API Endpoint (`/api/ai-capture`)

The endpoint accepts:
- `text`: The raw capture text
- `context`: Capture context ("work", "money", "general")
- `tab`: Capture tab type

Returns structured data compliant with the `DraftSituation` type.

### 2. Zod Validation

All AI responses are validated using strict schemas to ensure:
- Data integrity
- Type safety
- Consistent structure
- Error handling

### 3. Fallback Mechanism

If AI processing fails:
- Network errors → Uses local parser
- Validation errors → Uses local parser  
- Unexpected errors → Uses local parser
- All fallbacks maintain the same interface

## Implementation Details

### Files Created

1. `lib/zod-schemas.ts` - Zod validation schemas
2. `lib/ai-capture-api.ts` - Server-side AI processing logic
3. `app/api/ai-capture/route.ts` - API route handler
4. `scripts/test-ai-capture.mjs` - Testing script
5. `scripts/generate-dataset.mjs` - Dataset generator

### Components Modified

1. `components/capture-sheet.tsx` - Added AI processing UI elements and logic

## Usage Flow

1. User enters a work message in capture sheet
2. If context != "money" and tab != "Ask", AI processing is triggered
3. AI processes message through `/api/ai-capture` endpoint
4. Response is validated using Zod schemas
5. If valid, draft is presented to user for review
6. If invalid or error occurs, fallback to local parser
7. User can either accept AI suggestions or manually correct fields

## Security Considerations

- Raw messages are never logged
- All processing happens server-side
- Only structured data is sent to client
- Error messages are sanitized
- No PII exposure in logs

## Testing

Run the test script:
```bash
node scripts/test-ai-capture.mjs
```

Generate dataset:
```bash
node scripts/generate-dataset.mjs
```

## Future Improvements

1. Integration with real OpenAI API
2. Enhanced error reporting
3. Performance optimization
4. Additional validation rules
5. Better user experience for low-confidence results