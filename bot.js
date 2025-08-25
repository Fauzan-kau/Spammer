const { Client, LocalAuth } = require('whatsapp-web.js');
const qrcode = require('qrcode-terminal');
const readline = require('readline');

// Create WhatsApp client with local authentication
const client = new Client({
    authStrategy: new LocalAuth()
});

// Random messages array
const randomMessages = [
    "Hey! How's your day going? 😊",
    "Just thinking about you! Hope you're doing well 💭",
    "What's up? Any exciting plans today? 🎉",
    "Sending you good vibes! ✨",
    "Hope you're having an amazing day! 🌟",
    "Quick check-in - how are things? 👋",
    "Thought I'd say hi! What's new with you? 😄",
    "Hope your day is as awesome as you are! 🚀",
    "Just wanted to brighten your day a bit! ☀️",
    "Sending positive energy your way! ⚡",
    "What's the best part of your day so far? 🤔",
    "Hope you're smiling right now! 😁",
    "Random message to make you smile! 📱",
    "Thinking of you and hoping you're well! 💝",
    "May your day be filled with happiness! 🌈"
];

// Create readline interface for user input
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

// Global variable to control infinite spam
let isInfiniteSpamActive = false;
let infiniteSpamController = null;

// Function to get random message
function getRandomMessage() {
    return randomMessages[Math.floor(Math.random() * randomMessages.length)];
}

// Function to format phone number (add country code if needed)
function formatPhoneNumber(number) {
    // Remove any non-digit characters
    let cleaned = number.replace(/\D/g, '');
    
    // If number doesn't start with country code, assume it's Indian (+91)
    if (!cleaned.startsWith('91') && cleaned.length === 10) {
        cleaned = '91' + cleaned;
    }
    
    return cleaned + '@c.us';
}

// QR Code generation
client.on('qr', (qr) => {
    console.log('\n🔍 Scan this QR code with your WhatsApp:');
    qrcode.generate(qr, { small: true });
    console.log('\nOpen WhatsApp on your phone → Settings → Linked Devices → Link a Device');
});

// Client ready
client.on('ready', () => {
    console.log('\n✅ WhatsApp bot is ready!');
    console.log('🤖 You can now send random messages to any number.');
    showMenu();
});

// Authentication success
client.on('authenticated', () => {
    console.log('✅ Authentication successful!');
});

// Authentication failure
client.on('auth_failure', (msg) => {
    console.error('❌ Authentication failed:', msg);
});

// Client disconnected
client.on('disconnected', (reason) => {
    console.log('❌ Client was logged out:', reason);
});

// Show menu options
function showMenu() {
    console.log('\n📋 Available Commands:');
    console.log('1. Type a phone number to send a random message');
    console.log('2. Type "spam [number] [count] [delay]" for limited spam mode');
    console.log('3. Type "infinite [number] [delay]" for infinite spam mode');
    console.log('4. Type "stop" to stop infinite spam');
    console.log('5. Type "quit" to exit');
    console.log('6. Type "help" to show this menu again');
    console.log('\n💡 Examples:');
    console.log('   Single message: +919876543210 or 9876543210');
    console.log('   Limited spam: spam 9876543210 10 2 (sends 10 messages with 2 second delay)');
    console.log('   Infinite spam: infinite 9876543210 3 (keeps sending with 3 second delay)');
    promptUser();
}

// Prompt user for input
function promptUser() {
    rl.question('\n📱 Enter phone number (or command): ', (input) => {
        handleUserInput(input.trim());
    });
}

// Handle user input
async function handleUserInput(input) {
    if (input.toLowerCase() === 'quit' || input.toLowerCase() === 'exit') {
        if (isInfiniteSpamActive) {
            stopInfiniteSpam();
        }
        console.log('👋 Goodbye!');
        await client.destroy();
        rl.close();
        process.exit(0);
    } else if (input.toLowerCase() === 'help') {
        showMenu();
    } else if (input.toLowerCase() === 'stop') {
        stopInfiniteSpam();
        promptUser();
    } else if (input.toLowerCase().startsWith('spam ')) {
        await handleSpamCommand(input);
        promptUser();
    } else if (input.toLowerCase().startsWith('infinite ')) {
        await handleInfiniteSpamCommand(input);
        promptUser();
    } else if (input) {
        await sendRandomMessage(input);
        promptUser();
    } else {
        console.log('❌ Please enter a valid phone number or command.');
        promptUser();
    }
}

// Handle spam command
async function handleSpamCommand(input) {
    const parts = input.split(' ');
    if (parts.length < 2) {
        console.log('❌ Usage: spam [number] [count] [delay]');
        console.log('💡 Example: spam 9876543210 10 2');
        return;
    }
    
    const phoneNumber = parts[1];
    const count = parseInt(parts[2]) || 5; // Default 5 messages
    const delay = parseInt(parts[3]) || 1; // Default 1 second delay
    
    console.log(`\n🚀 Starting spam mode:`);
    console.log(`📱 Target: ${phoneNumber}`);
    console.log(`🔢 Messages: ${count}`);
    console.log(`⏰ Delay: ${delay} seconds`);
    console.log(`\n⚠️  Press Ctrl+C to stop anytime\n`);
    
    await spamMessages(phoneNumber, count, delay);
}

// Handle infinite spam command
async function handleInfiniteSpamCommand(input) {
    const parts = input.split(' ');
    if (parts.length < 2) {
        console.log('❌ Usage: infinite [number] [delay]');
        console.log('💡 Example: infinite 9876543210 3');
        return;
    }
    
    if (isInfiniteSpamActive) {
        console.log('⚠️ Infinite spam is already running! Type "stop" to stop it first.');
        return;
    }
    
    const phoneNumber = parts[1];
    const delay = parseInt(parts[2]) || 2; // Default 2 second delay
    
    console.log(`\n🔄 Starting INFINITE spam mode:`);
    console.log(`📱 Target: ${phoneNumber}`);
    console.log(`⏰ Delay: ${delay} seconds`);
    console.log(`\n⚠️  This will continue FOREVER until you type "stop" or press Ctrl+C\n`);
    
    await startInfiniteSpam(phoneNumber, delay);
}

// Start infinite spam
async function startInfiniteSpam(phoneNumber, delay) {
    const formattedNumber = formatPhoneNumber(phoneNumber);
    
    try {
        // Check if number exists on WhatsApp first
        const numberId = await client.getNumberId(formattedNumber);
        if (!numberId) {
            console.log('❌ This number is not registered on WhatsApp.');
            return;
        }
        
        isInfiniteSpamActive = true;
        let messageCount = 0;
        
        console.log('🚀 Infinite spam started! Type "stop" to halt.');
        
        const spamLoop = async () => {
            while (isInfiniteSpamActive) {
                try {
                    messageCount++;
                    const randomMsg = getRandomMessage();
                    console.log(`📤 [${messageCount}] Sending: "${randomMsg}"`);
                    
                    await client.sendMessage(formattedNumber, randomMsg);
                    console.log(`✅ [${messageCount}] Message sent!`);
                    
                    if (isInfiniteSpamActive) {
                        console.log(`⏰ Waiting ${delay} seconds...`);
                        await new Promise(resolve => {
                            infiniteSpamController = setTimeout(resolve, delay * 1000);
                        });
                    }
                    
                } catch (error) {
                    console.error(`❌ [${messageCount}] Error:`, error.message);
                    if (error.message.includes('Rate limit')) {
                        console.log('⏰ Rate limited! Waiting 30 seconds...');
                        await new Promise(resolve => {
                            infiniteSpamController = setTimeout(resolve, 30000);
                        });
                    }
                }
            }
        };
        
        await spamLoop();
        console.log(`\n🛑 Infinite spam stopped! Total messages sent: ${messageCount}`);
        
    } catch (error) {
        console.error('❌ Infinite spam failed:', error.message);
        isInfiniteSpamActive = false;
    }
}

// Stop infinite spam
function stopInfiniteSpam() {
    if (isInfiniteSpamActive) {
        console.log('\n🛑 Stopping infinite spam...');
        isInfiniteSpamActive = false;
        if (infiniteSpamController) {
            clearTimeout(infiniteSpamController);
            infiniteSpamController = null;
        }
    } else {
        console.log('ℹ️ No infinite spam is currently running.');
    }
}

// Spam messages function
async function spamMessages(phoneNumber, count, delay) {
    const formattedNumber = formatPhoneNumber(phoneNumber);
    
    try {
        // Check if number exists on WhatsApp first
        const numberId = await client.getNumberId(formattedNumber);
        if (!numberId) {
            console.log('❌ This number is not registered on WhatsApp.');
            return;
        }
        
        for (let i = 1; i <= count; i++) {
            try {
                const randomMsg = getRandomMessage();
                console.log(`📤 [${i}/${count}] Sending: "${randomMsg}"`);
                
                await client.sendMessage(formattedNumber, randomMsg);
                console.log(`✅ [${i}/${count}] Message sent!`);
                
                // Wait before sending next message (except for the last one)
                if (i < count) {
                    console.log(`⏰ Waiting ${delay} seconds...`);
                    await new Promise(resolve => setTimeout(resolve, delay * 1000));
                }
                
            } catch (error) {
                console.error(`❌ [${i}/${count}] Error:`, error.message);
                if (error.message.includes('Rate limit')) {
                    console.log('⏰ Rate limited! Waiting 30 seconds...');
                    await new Promise(resolve => setTimeout(resolve, 30000));
                }
            }
        }
        
        console.log(`\n🎉 Spam completed! Sent ${count} messages to ${phoneNumber}`);
        
    } catch (error) {
        console.error('❌ Spam failed:', error.message);
    }
}

// Send random message to specified number
async function sendRandomMessage(phoneNumber) {
    try {
        const formattedNumber = formatPhoneNumber(phoneNumber);
        const randomMsg = getRandomMessage();
        
        console.log(`\n📤 Sending message to: ${phoneNumber}`);
        console.log(`💬 Message: "${randomMsg}"`);
        
        // Check if number exists on WhatsApp
        const numberId = await client.getNumberId(formattedNumber);
        if (!numberId) {
            console.log('❌ This number is not registered on WhatsApp.');
            return;
        }
        
        // Send the message
        await client.sendMessage(formattedNumber, randomMsg);
        console.log('✅ Message sent successfully!');
        
    } catch (error) {
        console.error('❌ Error sending message:', error.message);
        if (error.message.includes('Rate limit')) {
            console.log('⏰ Please wait a moment before sending another message.');
        }
    }
}

// Handle process termination
process.on('SIGINT', async () => {
    console.log('\n\n👋 Shutting down bot...');
    await client.destroy();
    rl.close();
    process.exit(0);
});

// Start the client
console.log('🚀 Starting WhatsApp bot...');
console.log('📱 Please wait for QR code to appear...');
client.initialize();
