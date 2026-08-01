/**
 * RailSafe AI Assistant Service
 * Intelligently analyzes passenger queries, safety issues, IRCTC guidelines,
 * emergency protocols, and complaint status.
 */

const getAIResponse = (userPrompt) => {
  const prompt = userPrompt.toLowerCase();

  if (prompt.includes('sos') || prompt.includes('emergency') || prompt.includes('help') || prompt.includes('danger')) {
    return {
      text: "🚨 **EMERGENCY ASSISTANCE TRIGGERED**\n\nIf you are in immediate danger or witnessing a crime/medical emergency:\n1. Click the red **SOS Button** on top of your screen immediately.\n2. Call Railway Helpline: **139** or RPF Helpline: **182**.\n3. Stay calm in your coach. Our AI system will auto-dispatch nearby Railway Police at the next station.",
      action: "NAVIGATE_SOS"
    };
  }

  if (prompt.includes('theft') || prompt.includes('stolen') || prompt.includes('bag')) {
    return {
      text: "🛡️ **Report Theft Action Plan**:\n- Submit a complaint with category **'Theft'**.\n- Note down details of missing items, approximate location/time between stations.\n- The RPF personnel will meet you at the next station to file an official FIR.",
      action: "FILE_COMPLAINT"
    };
  }

  if (prompt.includes('harassment') || prompt.includes('woman') || prompt.includes('safety') || prompt.includes('eve teasing')) {
    return {
      text: "🛡️ **Women & Passenger Security Protocol**:\n- Railway Police (RPF/GRP) prioritize harassment cases as **High Priority**.\n- You can file an immediate complaint or press **SOS** for stealth alert dispatch.\n- Railway security team at the upcoming station will immediately board your coach.",
      action: "NAVIGATE_SOS"
    };
  }

  if (prompt.includes('clean') || prompt.includes('dirty') || prompt.includes('washroom') || prompt.includes('garbage')) {
    return {
      text: "🧹 **Clean Train Scheme Assistance**:\n- Raise a complaint under **'Cleanliness'** category with your Coach & Seat No.\n- Onboard cleaning staff will be alerted and dispatched within 15 minutes.",
      action: "FILE_COMPLAINT"
    };
  }

  if (prompt.includes('food') || prompt.includes('pantry') || prompt.includes('water')) {
    return {
      text: "🍱 **Catering & Water Complaints**:\n- Raise a complaint under **'Food Issue'** or **'Water Issue'**.\n- Please keep your catering bill receipt handy. Onboard IRCTC supervisors will inspect and replace items.",
      action: "FILE_COMPLAINT"
    };
  }

  if (prompt.includes('status') || prompt.includes('track') || prompt.includes('rc-')) {
    return {
      text: "🔍 **Complaint Tracking**:\n- Go to **Complaint History** or enter your Complaint ID (e.g., `RC-2026-8942`) in the search bar to view live officer assignment and arrival updates.",
      action: "TRACK_COMPLAINT"
    };
  }

  return {
    text: "🤖 **RailSafe AI Assistant**:\nI can assist you with:\n- Emergency SOS Dispatch\n- Theft, Security & Medical Assistance\n- Cleanliness & Catering Complaints\n- Complaint Status Tracking & Railway Rules\n\nHow can I support your journey today?",
    action: "GENERAL"
  };
};

module.exports = { getAIResponse };
