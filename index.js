const express = require('express');  
const { Client, middleware } = require('@line/bot-sdk');  
const app = express();  
const PORT = process.env.PORT || 3000;  
const lineClient = new Client({  
  channelAccessToken: process.env.LINE_CHANNEL_ACCESS_TOKEN,  
  channelSecret: process.env.LINE_CHANNEL_SECRET,  
});  
app.use(middleware({  
  channelSecret: process.env.LINE_CHANNEL_SECRET,  
}));  
app.post('/webhook', async (req, res) => {  
  try {  
    const events = req.body.events;  
      
    await Promise.all(  
      events.map(async (event) => {  
        if (event.type === 'message' && event.message.type === 'text') {  
          await lineClient.replyMessage(event.replyToken, {  
            type: 'text',  
            text: `你說: ${event.message.text}`,  
          });  
        }  
      })  
    );  
      
    res.json({ success: true });  
  } catch (error) {  
    console.error('Error:', error);  
    res.status(500).json({ error: 'Internal Server Error' });  
  }  
});  
app.get('/health', (req, res) => {  
  res.json({ status: 'ok' });  
});  
app.listen(PORT, () => {  
  console.log(`LINE Bot server running on port ${PORT}`);  
});  
