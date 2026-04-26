# Change Log

## [21.0]

-   Added Support for conversation history
    -   Copilot Voice now looks back at past few interactions to provide better responses
-   Added Support for Code Dictation for `JavaScript`, `Typescript` and `Python`
    -   When a `JavaScript`, `Typescript` and `Python` file is open in editor
    -   User can say `type <code>` to insert code at the cursor location
    -   Example in `JavaScript`:
        -   `type function hello underscore world a b` will insert `function hello_world(a, b) :` at the cursor location
    -   Example in `Python`:
        -   `type hash this is a comment` will insert `# this is a comment` at the cursor location

## [20.0]

-   Updated the explain code feature

## [19.0]

-   Hot fix for the issue where the extension was not working for some users.

## [18.0]

-   Bug fixes

## [17.0]

-   Updated the Discord invite links, which had broken. They now go via a URL shortener we can more quickly
    update in future.
-   Updated STT/TTS models.
-   Updated Intent Detection Logic
-   Added a new command to do file handling operations
    -   "create file <filename>"
    -   "delete file <filename>"
    -   "create file <filename> inside folder <foldername>"
    -   "delete file <filename> inside folder <foldername>"
    -   "create folder <foldername>"
    -   "delete folder <foldername>"
    -   "create folder <foldername> inside folder <foldername>"

## [16.0]

-   Renamed the dropdown item in the Output pane from "Copilot Voice" to "GitHub Copilot Voice" for consistency with
    other GitHub Copilot extensions.
-   Fixed a memory leak in the Java speech server when changing speech recognition settings such as the silence timeout.

## [15.0]

-   Tweaked the way settings are listed in the package file: this means that the "cancel word" option now shows up properly.

-   Bug fix for the problem where we sent to big prompts to the AI models.

## [14.0]

-   Debugging via voice has been improved in general: We have added a lot of new utterances to basic debugging-related commands
    (such as start/stop/restart debugging, step over/into/out), plus we have added support for the creation/removal of breakpoints
    and the simple inspection of values of variables during debugging.
-   Fixed a bug where the responses from 'Hey, GitHub!' contained things like '%from%' instead of the actual value intended
-   Rebranding to "Copilot Voice"
-   Changed the wake word from "Hey, GitHub!" to "Copilot"

## [13.0]

-   Added ❤️,👍,👎 emojis for users to provide feedback on the suggestions.
-   Chat panel now shows the GH username under the blue chat bubble instead of a generic "You" text.
-   Introduced a configurable cancel word phrase to cancel the current command
-   Added horizontal scroll bar to the chat panel if the code overflows the width of the panel
-   Bug Fixes
    -   Fixed a bug where the chat panel showed message undefined when it was closed and reopened
    -   Fixed a bug where the pause listening got stuck in an invalid state
    -   Fixed issue with empty completions form the model
    -   Fixed an issue with "accept/reject" causing unintended changes to the code

## [12.0]

-   Bug Fix where live transcript was not showing up in the chat panel

## [11.0]

-   updated logic to stop responding to commands when the VScode window is not in focus
-   Bug fix for problem where previous messages changed to 'undefined' when switching away from and
    then back to the "Hey, GitHub" pane.
-   Changing the speech rate and silence timeout value in the Hey, GitHub configuration in VS Code immediately
    takes effect now, and there is no need anymore to restart VS Code.
-   Hey GitHub! can now generate actions that can be executed in terminal.
-   Skips the code part of responses during the speech synthesis

## [10.0]

-   Updated the conversational capabilities.
-   Renamed "Code Mode" to "Active Mode" to better reflect what it does.
-   Users do not need to say "Hey GitHub <command>" in the "Active Mode" for IDE interactions.
-   The Hey, GitHub! status bar item in the bottom of the VS Code window now better reflects the state of the extension.
    A pulse icon appears only if the extension is active, listening, or processing. Additionally, in these states, the
    button also display whether we are in standard or code mode. Finally, when the extension is deactivated, we signal that
    with a different color (which is exactly what Copilot does).
-   Fixes Pause/Unpause issue with STT.
-   Increased the timeout for connecting to the embedded speech engine to 30s, and don't show a message saying that the
    connection has failed until we really have given up.
-   Added a UI icon "toggle speech" to easily turn on/off the speech synthesis.

## [0.9]

-   Added support to have multiple VSCode windows open and work with embedded speech engine.
-   Fixed the code mode graphics not showing up when the webview is repainted.
-   Updated ReadMe
-   Update Discord invite link to hopefully not expire
-   If no code is selected, edit action will work on the current line
-   Added a command to stop active speech synthesis
-   Bug fix to stop the speech recognition when the speech synthesis is active

## [0.8]

-   Tweak error message and improve logging for the Java speech server process

## [0.7]

-   Introduce nightly pre-releases

## [0.6]

-   Fix some marketplace links

## [0.5]

-   Initial preview release

## [0.4]

-   Updated the release process to use `npm version minor` instead of the manual updates

## [0.0.11]

-   Updated Cognitive speech SDK to the latest release 1.24.0
-   Added a config parameter to set the speech SDK silence timeout for performance tuning
-   Misc bug fixes and improvements
    -   Don't run slot extraction if wake word was not present
    -   Negative ding added on no code completion
    -   Fixed issue where the utterance was spoken after turning on the code mode thus created feedback from `tts` to `stt`
    -   `Hey, GitHub! Chat` => `Hey, GitHub!`

## [0.0.11]

-   Updated Cognitive speech SDK to the latest release 1.24.2
-   Updated Cognitive speech models to the latest

## [0.0.10]

-   Updated the UX to reflect the shift from `Ok Cody` to `Hey, GitHub!`
    -   updated the wake word model to `Hey, GitHub!`
    -   updated the text strings to reflect the new name
-   Moved the OpenAI communication via copilot proxy
    -   This removes the requirement for user to put their `OpenAI API key` in the configuration
-   Added UI toggle to pause resume listening and transcripts
-   Added compound commands: insert line at position x, go to end of line x
-   Chatview now uses teh VSCode color theme elements to dynamically change the colors
-   Misc bug fixes an performance improvements

## [0.0.9]

-   Bug fixes and improvements
    -   Improved performance by having a including nlpjs intent detection in main extension as opposed to calling a node process on every request
-   UX enhancements:
    -   Implicit acceptances of the completions
        -   User can say next request instead of saying explicit `yes' to accept the completion
    -   Editing code in ghost-text mode before accepting the completion
    -   Added a feature to pause/resume the STT "pause recognition"

## [0.0.8]

-   Bug fixes and improvements
-   UX enhancements:
    -   Added new ghost string based interaction for user to accept suggestions in the editor
    -   Added interaction to edit code
    -   Added interaction to force code completion

## [0.0.7]

-   Bug fixes and Prompt Optimizations
    -   Fixed comment character bug in python prompts
    -   Updated Python prompts to leverage doc strings for prompts
    -   Using the code context for prompts
    -   Fixes to select line commands
-   UX enhancements:
    -   Added new ghost string based interaction for user to accept suggestions
    -   Continuos Suggestions - Cody attempts to generate new suggestions automatically when applicable

## [0.0.6]

-   Bug fixes and Prompt Optimizations
-   Complex commands: 2 new commands added for Quick Open and Git commit
-   UX enhancements:
    -   Open Co-pilot panel during Cody interactions
    -   Updated Chat Panel Graphics
    -   Feature to control Cody speech rate [1 - 200%]

## [0.0.5]

-   Integration with Copilot backend
-   Intent detection improvements with additional utterances for commands and updated model
    -   Added complex command "Find X In Files " complex command to search across different files
-   Chat Panel UI improvements
-   Removed features
    -   Migrate from X to Y
    -   Give support on X

## [0.0.4]

-   Voice commanding improvements
-   Code mode improvements supporting a mixture of custom vocabulary and natural language to code.
    Support has been added for JavaScript, Java, C++, JavaScript-React and Python.

## [0.0.3]

-   Live Transcript of the Speech Recognition on Hello Cody Chat Pane
-   Masked profanity in Speech Recognition because ...
-   Cleaned up Utterances for simple commands
-   Added a new spoken command `type` for dictating code in code mode.
    -   For example, `type hello world` will result in `hello world` written at the cursor location in the code editor.
-   Initial release of slotted commands. For example:
    -   type `<dictation text>`
    -   go to line `<line number>` (works via generalized slot extraction)
    -   open file named `<file name>` (works via generalized slot extraction)
    -   search the web for `<search term>` (works via generalized slot extraction, so should be better and more flexible)
-   Fixed bug with ding sounds not being played when a command is executed.

## [0.0.2]

-   Improved the Embedded Speech Engine Performance

## [0.0.1]

-   Initial release
