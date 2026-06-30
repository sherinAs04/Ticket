// Generates realistic mock AI Assistant responses based on a ticket and an action.
// No real AI/LLM is used; responses are templated from the ticket content.

function buildSummary(ticket) {
  return (
    `Summary of ${ticket.id}: "${ticket.title}". ` +
    `This is a ${ticket.priority.toLowerCase()}-priority ticket currently marked as ${ticket.status}. ` +
    `Reported by ${ticket.requesterName} and assigned to ${ticket.assignedTo}. ` +
    `Core issue: ${ticket.description}`
  );
}

function buildNextSteps(ticket) {
  const steps = [];

  if (ticket.status === 'Open') {
    steps.push('Acknowledge the ticket and confirm reproduction steps with the requester.');
    steps.push('Assign clear ownership and set an expected response time.');
  } else if (ticket.status === 'In Progress') {
    steps.push('Post a short progress update for the requester.');
    steps.push('Verify the fix in a staging environment before release.');
  } else if (ticket.status === 'Resolved') {
    steps.push('Confirm resolution with the requester and capture sign-off.');
    steps.push('Document the root cause and close the ticket.');
  } else {
    steps.push('Review the closure notes and ensure follow-up actions are tracked.');
  }

  if (ticket.priority === 'Critical' || ticket.priority === 'High') {
    steps.push('Escalate to the on-call lead and notify stakeholders proactively.');
  }

  steps.push('Add a comment summarizing the latest status for visibility.');

  return (
    `Suggested next steps for ${ticket.id}:\n` +
    steps.map((s, i) => `${i + 1}. ${s}`).join('\n')
  );
}

function buildDraftReply(ticket) {
  return (
    `Hi ${ticket.requesterName},\n\n` +
    `Thank you for reaching out regarding "${ticket.title}" (${ticket.id}). ` +
    `We have logged this as a ${ticket.priority.toLowerCase()}-priority item and it is currently ${ticket.status.toLowerCase()}. ` +
    `${ticket.assignedTo} is handling your case and will keep you updated on progress. ` +
    `We appreciate your patience and will follow up as soon as we have more information.\n\n` +
    `Best regards,\nSupport Team`
  );
}

function generateAiResponse(ticket, action) {
  switch (action) {
    case 'summarize':
      return buildSummary(ticket);
    case 'next-steps':
      return buildNextSteps(ticket);
    case 'draft-reply':
      return buildDraftReply(ticket);
    default:
      return `Unsupported action "${action}". Try one of: summarize, next-steps, draft-reply.`;
  }
}

module.exports = { generateAiResponse };
