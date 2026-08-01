import API from './api';

export const sendAIChatMessage = async (prompt) => {
  try {
    const response = await API.post('/ai/chat', { prompt });
    return response.data;
  } catch (error) {
    const textLower = prompt.toLowerCase();

    if (textLower.includes('sos') || textLower.includes('emergency') || textLower.includes('danger')) {
      return {
        success: true,
        response: {
          text: "🚨 **CRITICAL SAFETY PROTOCOL**:\nPress the red **SOS Button** immediately! Your train, coach, and seat location will be broadcast directly to the Railway Police (RPF) team at the next station.",
          action: "NAVIGATE_SOS"
        }
      };
    }

    if (textLower.includes('clean') || textLower.includes('water') || textLower.includes('toilet')) {
      return {
        success: true,
        response: {
          text: "🧹 **Clean Train Scheme**:\nYou can raise a complaint under category **Cleanliness** or **Water Issue**. Onboard cleaning staff will be alerted and dispatched to your coach.",
          action: "FILE_COMPLAINT"
        }
      };
    }

    if (textLower.includes('theft') || textLower.includes('stolen')) {
      return {
        success: true,
        response: {
          text: "🛡️ **Theft Assistance**:\nFile a complaint immediately under **Theft** category. Note missing items and coach details. RPF personnel will meet you at the upcoming station to register an official report.",
          action: "FILE_COMPLAINT"
        }
      };
    }

    return {
      success: true,
      response: {
        text: "🤖 **RailSafe AI Assistant**:\nI am here to assist with emergency SOS dispatches, theft & security reports, cleanliness complaints, and live complaint tracking. How can I help you right now?",
        action: "GENERAL"
      }
    };
  }
};
