# Empty consumers file - WebSocket support placeholder
from channels.generic.websocket import AsyncWebsocketConsumer

class PlaceholderConsumer(AsyncWebsocketConsumer):
    async def connect(self):
        await self.accept()
    
    async def disconnect(self, close_code):
        pass
    
    async def receive(self, text_data):
        pass