# AI in the editor

This is optional, and off until you add a key. Dotnote works with Anthropic, OpenAI and any provider with an OpenAI-compatible API, including one running on your own computer.

Add a provider in Preferences → Integrations. Your key is stored in the system keyring (Credential Manager on Windows), not in a file.

## Rewrite a selection

Select some text and press `Ctrl+Enter`. Pick a ready-made instruction or write your own, then read the result before you apply it.

Only the selected text and your instruction are sent.

## Suggestions while you type

Turn on Next edit suggestions in Preferences → Integrations. When you pause after typing or erasing with `Backspace`, or start a new line with `Enter`, a possible continuation appears in grey. Press `Tab` to accept it or `Esc` to dismiss it, or just keep typing.

You can set a separate, faster model for suggestions.

To make a suggestion, Dotnote sends the text around your cursor, the note’s title and the heading you are under, up to 4 KB in total. Leave suggestions off if you don’t want that.
