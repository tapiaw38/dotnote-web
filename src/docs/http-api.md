# Local HTTP API

Use it to script your notes from this computer. It’s off by default; enable it in Preferences → Integrations → Local HTTP API.

It only listens on `127.0.0.1`, on port 19840 unless you change it, and every request needs the token shown in Preferences.

## Read

The examples on this page are written for a Linux shell. In PowerShell, adapt the variables, quoting and line breaks.

```sh
TOKEN='paste your token'
BASE='http://127.0.0.1:19840'

curl -s -H "Authorization: Bearer $TOKEN" "$BASE/notes"
curl -s -H "Authorization: Bearer $TOKEN" "$BASE/notebooks"
curl -s -H "Authorization: Bearer $TOKEN" "$BASE/tags"
```

Search with the [same filters](/docs/search) as the app:

```sh
curl -s -H "Authorization: Bearer $TOKEN" --get \
  --data-urlencode 'q=tag:release status:Active' "$BASE/notes"
```

## Create

```sh
curl -s -X POST -H "Authorization: Bearer $TOKEN" \
  -H 'Content-Type: application/json' \
  -d '{"title":"From a script","body":"# Hello","tags":["api"]}' \
  "$BASE/notes"
```

## Update and delete

Send the note’s `updatedAt` as `version`. If the note changed since you read it, you get a `409` and nothing is overwritten.

```sh
curl -s -X PATCH -H "Authorization: Bearer $TOKEN" \
  -H 'Content-Type: application/json' \
  -d '{"version":1700000000000,"status":"Completed"}' \
  "$BASE/notes/NOTE_ID"

curl -s -X DELETE -H "Authorization: Bearer $TOKEN" "$BASE/notes/NOTE_ID"
```

## Errors

Errors are JSON with a `code` and a `message`.

| Status | Meaning |
| --- | --- |
| `400` | Something in the request isn’t valid |
| `401` | The token is missing or wrong |
| `403` | The API is read-only |
| `404` | No such note |
| `409` | The note changed since you read it |
