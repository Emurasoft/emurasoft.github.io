# Editor\_UpdateToolbar

指定するコマンドIDのツールバーの状態を更新します。このインライン関数を使うか、または
[EE\_UPDATE\_TOOLBAR メッセージ](../message/ee_update_toolbar) を直接送ることができます。

```cpp
void Editor_UpdateToolbar( HWND hwnd, UINT nCmdID );
```

## パラメーター

`hwnd`

EmEditor ビューまたはフレームのウィンドウ ハンドルを指定します。

`nCmdID`

ボタンのコマンド ID を指定します。EmEditor はこの値にかかわらず、すべてのツール バー ボタンの状態を更新します。

## 戻り値

戻り値は利用されません。
