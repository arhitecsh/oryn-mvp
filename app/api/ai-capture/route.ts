import { NextRequest, NextResponse } from 'next/server';
import { AIResponseSchema, validateAIResponse } from '@/lib/zod-schemas';

// Mock AI service - in real implementation this would call OpenAI
async function mockAIProcess(text: string, context: string) {
  // In a real implementation, this would call OpenAI API
  // For now we'll simulate with a simple mock
  
  // Simple mock logic to demonstrate structure
  const mockResponse = {
    work: {
      id: `mock-${Date.now()}`,
      title: "Mock Work Item",
      type: "Booking",
      segment: "Model / Booking",
      client: "Mock Client",
      personId: "mock-person",
      status: "New",
      date: "Date missing",
      time: "Time TBC",
      startTime: undefined,
      endTime: undefined,
      rate: "TBC",
      rateUnit: undefined,
      gross: 0,
      net: 0,
      currency: "USD",
      location: "Location TBC",
      usage: "Unknown",
      risks: [],
      missingFields: ["Client", "Date"],
      nextActions: ["Ask details"],
      paymentStatus: "Pending",
      followUpDate: "Tomorrow",
      confidence: "Low",
      sourceChannel: "Text capture",
      sourceSnippet: text,
      notes: "Created from AI processing",
      artifactId: `artifact-${Date.now()}`,
      assertions: [],
      proposedAction: "",
      todayStatus: undefined,
      watches: []
    },
    fields: [
      {
        id: "client",
        label: "Client",
        value: "Mock Client",
        kind: "inference",
        missing: false
      },
      {
        id: "type",
        label: "Type",
        value: "Booking",
        kind: "inference",
        missing: false
      },
      {
        id: "date",
        label: "Date",
        value: "",
        kind: "observed",
        missing: true
      },
      {
        id: "time",
        label: "Time",
        value: "Time TBC",
        kind: "observed",
        missing: true
      },
      {
        id: "money",
        label: "Rate",
        value: "",
        kind: "observed",
        missing: true
      }
    ],
    confidence: "Low",
    missingFields: ["Client", "Date"],
    rawText: text,
    sourceTab: "Paste",
    edited: false
  };

  return mockResponse;
}

export async function POST(request: NextRequest) {
  try {
    const { text, context, tab } = await request.json();

    // Validate input
    if (!text || typeof text !== 'string') {
      return NextResponse.json(
        { error: 'Invalid text input' },
        { status: 400 }
      );
    }

    // Simulate AI processing delay
    await new Promise(resolve => setTimeout(resolve, 100));

    // Process through AI (mocked)
    let aiResponse;
    try {
      aiResponse = await mockAIProcess(text, context);
    } catch (aiError) {
      console.error('AI processing error:', aiError);
      
      // Fallback to local parser
      const fallbackResponse = {
        work: {
          id: `fallback-${Date.now()}`,
          title: "Fallback Work Item",
          type: "Booking",
          segment: "Model / Booking",
          client: "New client",
          personId: "fallback-person",
          status: "New",
          date: "Date missing",
          time: "Time TBC",
          startTime: undefined,
          endTime: undefined,
          rate: "TBC",
          rateUnit: undefined,
          gross: 0,
          net: 0,
          currency: "USD",
          location: "Location TBC",
          usage: "Unknown",
          risks: [],
          missingFields: ["Client", "Date", "Rate"],
          nextActions: ["Ask details"],
          paymentStatus: "Pending",
          followUpDate: "Tomorrow",
          confidence: "Low",
          sourceChannel: "Text capture",
          sourceSnippet: text,
          notes: "Created from fallback processing",
          artifactId: `artifact-${Date.now()}`,
          assertions: [],
          proposedAction: "",
          todayStatus: undefined,
          watches: []
        },
        fields: [
          {
            id: "client",
            label: "Client",
            value: "",
            kind: "inference",
            missing: true
          },
          {
            id: "type",
            label: "Type",
            value: "Booking",
            kind: "inference",
            missing: false
          },
          {
            id: "date",
            label: "Date",
            value: "",
            kind: "observed",
            missing: true
          },
          {
            id: "time",
            label: "Time",
            value: "Time TBC",
            kind: "observed",
            missing: true
          },
          {
            id: "money",
            label: "Rate",
            value: "",
            kind: "observed",
            missing: true
          }
        ],
        confidence: "Low",
        missingFields: ["Client", "Date", "Rate"],
        rawText: text,
        sourceTab: tab,
        edited: false
      };

      return NextResponse.json(fallbackResponse);
    }

    // Validate the AI response
    const validationResult = validateAIResponse(aiResponse);
    
    if (!validationResult.success) {
      console.error('AI response validation failed:', validationResult.error);
      
      // Fallback to local parser on validation error
      const fallbackResponse = {
        work: {
          id: `fallback-validation-${Date.now()}`,
          title: "Fallback Work Item",
          type: "Booking",
          segment: "Model / Booking",
          client: "New client",
          personId: "fallback-validation-person",
          status: "New",
          date: "Date missing",
          time: "Time TBC",
          startTime: undefined,
          endTime: undefined,
          rate: "TBC",
          rateUnit: undefined,
          gross: 0,
          net: 0,
          currency: "USD",
          location: "Location TBC",
          usage: "Unknown",
          risks: [],
          missingFields: ["Client", "Date", "Rate"],
          nextActions: ["Ask details"],
          paymentStatus: "Pending",
          followUpDate: "Tomorrow",
          confidence: "Low",
          sourceChannel: "Text capture",
          sourceSnippet: text,
          notes: "Created from fallback processing due to validation error",
          artifactId: `artifact-${Date.now()}`,
          assertions: [],
          proposedAction: "",
          todayStatus: undefined,
          watches: []
        },
        fields: [
          {
            id: "client",
            label: "Client",
            value: "",
            kind: "inference",
            missing: true
          },
          {
            id: "type",
            label: "Type",
            value: "Booking",
            kind: "inference",
            missing: false
          },
          {
            id: "date",
            label: "Date",
            value: "",
            kind: "observed",
            missing: true
          },
          {
            id: "time",
            label: "Time",
            value: "Time TBC",
            kind: "observed",
            missing: true
          },
          {
            id: "money",
            label: "Rate",
            value: "",
            kind: "observed",
            missing: true
          }
        ],
        confidence: "Low",
        missingFields: ["Client", "Date", "Rate"],
        rawText: text,
        sourceTab: tab,
        edited: false
      };

      return NextResponse.json(fallbackResponse);
    }

    // Return successful response
    return NextResponse.json(aiResponse);
  } catch (error) {
    console.error('AI endpoint error:', error);
    
    // Return fallback response on unexpected errors
    return NextResponse.json({
      work: {
        id: `fallback-error-${Date.now()}`,
        title: "Fallback Work Item",
        type: "Booking",
        segment: "Model / Booking",
        client: "New client",
        personId: "fallback-error-person",
        status: "New",
        date: "Date missing",
        time: "Time TBC",
        startTime: undefined,
        endTime: undefined,
        rate: "TBC",
        rateUnit: undefined,
        gross: 0,
        net: 0,
        currency: "USD",
        location: "Location TBC",
        usage: "Unknown",
        risks: [],
        missingFields: ["Client", "Date", "Rate"],
        nextActions: ["Ask details"],
        paymentStatus: "Pending",
        followUpDate: "Tomorrow",
        confidence: "Low",
        sourceChannel: "Text capture",
        sourceSnippet: "Error processing message",
        notes: "Created from fallback processing due to server error",
        artifactId: `artifact-${Date.now()}`,
        assertions: [],
        proposedAction: "",
        todayStatus: undefined,
        watches: []
      },
      fields: [
        {
          id: "client",
          label: "Client",
          value: "",
          kind: "inference",
          missing: true
        },
        {
          id: "type",
          label: "Type",
          value: "Booking",
          kind: "inference",
          missing: false
        },
        {
          id: "date",
          label: "Date",
          value: "",
          kind: "observed",
          missing: true
        },
        {
          id: "time",
          label: "Time",
          value: "Time TBC",
          kind: "observed",
          missing: true
        },
        {
          id: "money",
          label: "Rate",
          value: "",
          kind: "observed",
          missing: true
        }
      ],
      confidence: "Low",
      missingFields: ["Client", "Date", "Rate"],
      rawText: "Error processing message",
      sourceTab: "Paste",
      edited: false
    });
  }
}
