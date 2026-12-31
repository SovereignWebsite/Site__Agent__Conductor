# what a chat makes of a picture: chat.py in.png out.jpg longest quality
import sys
from PIL import Image
i=Image.open(sys.argv[1]).convert('RGB');m=int(sys.argv[3]);s=min(1,m/max(i.size));i=i.resize((round(i.width*s),round(i.height*s)),Image.LANCZOS);i.save(sys.argv[2],quality=int(sys.argv[4]));print(i.size)
