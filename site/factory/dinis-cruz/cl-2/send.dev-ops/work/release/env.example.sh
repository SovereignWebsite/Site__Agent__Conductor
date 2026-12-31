# Copy to a folder of your own and set W. What every step needs, as .github/workflows/ci.yml of the site has it.
W=/home/user/send-work                                                   # work trees, tools and logs
SITE=/home/user/sgit-ai/sgit-ai__website__send                           # a clone with the whole history and all tags
export SEND_API=/home/user/sgit-ai/sgit-ai__website__send__api           # both on dev, and fetched just before
export STORYBOARDS_API=/home/user/sgit-ai/sgit-ai__website__storyboards__api
export AXE=$W/node_modules/axe-core TOOLS=$W/tools-py FONTCONFIG_FILE=$W/fonts.conf PLAYWRIGHT_BROWSERS_PATH=$W/browsers
