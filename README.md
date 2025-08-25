# WhatsApp Automated Messaging Bot

A professional Node.js application that integrates with WhatsApp Web API to deliver automated messaging capabilities for business communication and outreach.

## Core Features

- 🔐 **Secure Authentication** - QR code-based WhatsApp Web integration
- 📱 **Multi-Mode Messaging** - Single, batch, and continuous messaging options
- 💾 **Session Persistence** - Maintains authentication across sessions
- 🎲 **Dynamic Content** - 15 pre-configured professional message templates
- 🌍 **International Support** - Automatic country code detection and formatting
- ✅ **Contact Validation** - Real-time WhatsApp number verification
- 🔄 **Infinite Messaging** - Continuous message delivery with customizable intervals

## Installation & Setup

1. **Install Dependencies:**
   ```bash
   npm install
   ```

2. **Launch Application:**
   ```bash
   npm start
   ```

3. **Authentication Process:**
   - Open WhatsApp mobile application
   - Navigate to Settings → Linked Devices → Link a Device
   - Scan the QR code displayed in the terminal

## Command Reference

### Basic Commands

| Command | Description | Example |
|---------|-------------|---------|
| `[phone_number]` | Send single random message | `9876543210` or `+919876543210` |
| `help` | Display command menu | `help` |
| `quit` / `exit` | Terminate application | `quit` |

### Advanced Messaging Commands

| Command | Syntax | Description | Example |
|---------|--------|-------------|---------|
| **Batch Messaging** | `spam [number] [count] [delay]` | Send specified number of messages with delay | `spam 9876543210 10 2` |
| **Infinite Messaging** | `infinite [number] [delay]` | Continuous messaging until stopped | `infinite 9876543210 3` |
| **Stop Infinite** | `stop` | Halt continuous messaging | `stop` |

### Command Parameters

- **`[number]`** - Target phone number (supports multiple formats)
- **`[count]`** - Number of messages to send (batch mode only)
- **`[delay]`** - Interval between messages in seconds (default: 2 seconds)

## Supported Phone Number Formats

The application automatically processes various international number formats:

- **Local Format:** `9876543210` (automatically adds +91 country code)
- **International Format:** `+919876543210`
- **Country Code Format:** `919876543210`

## Message Templates

The bot utilizes 15 professionally crafted message templates including:

- "Hey! How's your day going? 😊"
- "Just thinking about you! Hope you're doing well 💭"
- "Sending you good vibes! ✨"
- "Hope you're having an amazing day! 🌟"
- And 11 additional variations...

## Operational Guidelines

### Best Practices
- ⚠️ **Compliance:** Ensure all messaging complies with local regulations and WhatsApp Terms of Service
- 📊 **Rate Limiting:** WhatsApp enforces automatic rate limits - the bot handles these gracefully
- 🔒 **Data Security:** Authentication sessions are stored locally and encrypted
- 📱 **Target Validation:** All numbers are verified for WhatsApp registration before messaging

### Performance Considerations
- **Recommended Delay:** Minimum 2-3 seconds between messages to avoid rate limiting
- **Session Management:** Authentication persists between application restarts
- **Error Handling:** Automatic retry logic for temporary network issues

## Troubleshooting

| Issue | Solution |
|-------|----------|
| **QR Code Not Displaying** | Restart the application and ensure terminal supports QR rendering |
| **Authentication Failure** | Delete `.wwebjs_auth` directory and re-authenticate |
| **Message Delivery Failure** | Verify target number is registered on WhatsApp |
| **Rate Limit Errors** | Increase delay between messages or wait before resuming |
| **Infinite Mode Not Stopping** | Use `stop` command or terminate with `Ctrl+C` |

## Technical Specifications

- **Runtime:** Node.js v14+ required
- **Dependencies:** whatsapp-web.js, qrcode-terminal, readline
- **Platform:** Cross-platform (Windows, macOS, Linux)
- **Storage:** Local session files in `.wwebjs_auth` directory

## Disclaimer

This application is designed for legitimate business communication purposes. Users are responsible for ensuring compliance with applicable laws, regulations, and WhatsApp's Terms of Service. Misuse for spam or harassment is strictly prohibited.
