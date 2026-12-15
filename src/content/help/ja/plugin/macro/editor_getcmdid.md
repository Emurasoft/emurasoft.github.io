# Editor\_GetCmdID

プラグインのコマンドIDを取得します。このインライン関数を使うか、または [EE\_GET\_CMD\_ID](../message/ee_get_cmd_id) メッセージを直接送ることができます。

```cpp
UINT Editor_GetCmdID( HWND hwnd, HINSTANCE hInstance );
```

## パラメーター

`hwnd`

EmEditor ビューまたはフレームのウィンドウ ハンドルを指定します。

`hInstance`

プラグインのインスタンス ハンドルを指定します。

## 戻り値

このプラグインを実行するためのコマンドIDを返します。
