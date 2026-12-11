# 💻 Telegram Laptop Controller

A lightweight Node.js application to remotely control your Windows laptop using a Telegram bot. No external hosting or database required.

## 🚀 Installation & Setup

**1. Clone the repository**

```bash
git clone https://github.com/YOUR_USERNAME/telegram-laptop-controller.git
cd telegram-laptop-controller
```

**2. Install dependencies**

```bash
npm install
```

**3. Configure Telegram**

- Create a bot using [@BotFather](https://t.me/BotFather) and copy the bot token.
- Get your Telegram user ID using [@userinfobot](https://t.me/userinfobot).

**4. Create a `.env` file**

```env
BOT_TOKEN=your_bot_token
ALLOWED_USER_ID=your_telegram_user_id
```

**5. Start the application**

```bash
npm start
```

Open your Telegram bot and send `/start`.

## 🤖 Available Commands

| Command | Description |
|---|---|
| `/start` | Show all commands |
| `/status` | Check CPU and RAM usage |
| `/battery` | Check battery status |
| `/shutdown` | Shut down laptop |
| `/restart` | Restart laptop |
| `/confirm` | Confirm power operation |
| `/cancel` | Cancel power operation |
| `/lock` | Lock laptop |

## 🛠️ Tech Stack

Node.js, JavaScript, Telegram Bot API, Systeminformation and Dotenv.

## 🔒 Security & Requirements

- Windows 10/11 and a supported Node.js LTS version.
- Only the authorized Telegram user can execute commands.
- Never commit your `.env` file to GitHub.
- The laptop must be powered on and connected to the internet.
- Use Windows Task Scheduler for automatic startup.

---

⭐ Star this repository if you find it useful!