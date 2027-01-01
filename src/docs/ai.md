# AI in the editor

AI is optional. Choose Dotnote AI to use it without your own API key, or use Anthropic, OpenAI or a provider with an OpenAI-compatible API, including one running on your own computer.

In Preferences → Integrations, choose a provider and select **Save & use**. Dotnote AI requires a [Dotnote account](/docs/account); it is in free beta. On Android, open **AI provider** in Preferences. If you use your own key, it is stored in the system keyring (Credential Manager on Windows), not in a file.

Text sent to Dotnote AI is not end-to-end encrypted: the AI service processes it. This is separate from [Cloud Sync](/docs/cloud-sync) encryption.

## Rewrite a selection

Select some text and press `Ctrl+Enter`. Pick a ready-made instruction or write your own, then read the result before you apply it.

Only the selected text and your instruction are sent.

## Suggestions while you type

Turn on Next edit suggestions in Preferences → Integrations. When you pause after typing or erasing with `Backspace`, or start a new line with `Enter`, a possible continuation appears in grey. Press `Tab` to accept it or `Esc` to dismiss it, or just keep typing.

You can set a separate, faster model for suggestions.

To make a suggestion, Dotnote sends the text around your cursor, the note’s title and the heading you are under, up to 4 KB in total. Leave suggestions off if you don’t want that.

## Use linked notes as context

Suggestions can also take into account the notes linked from or to the open one. Turn on **Use linked notes as context** in Preferences → Integrations, below the suggestions.

It is off by default because it sends more to your provider: the titles and first lines of up to 3 linked notes, at most 1 KB of the 4 KB. They can come from any notebook. The option turns itself off when you change the provider.

This needs Dotnote 0.6.0 or later.
