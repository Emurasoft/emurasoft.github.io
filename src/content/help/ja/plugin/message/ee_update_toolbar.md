# EE\_UPDATE\_TOOLBAR

ツール バーのボタンの状態を更新します。このメッセージを直接送るか、または
[Editor\_UpdateToolbar インライン関数](../macro/editor_updatetoolbar) を使うことができます。

```cpp
EE_UPDATE_TOOLBAR
wParam = (WPARAM) (UINT) nCmdID;
lParam = 0;
```

## パラメーター

`nCmdID`

更新するツール バー ボタンの [コマンド ID](../cmdid/index) を指定します。このパラメーターは現在無視され、すべてのツール バー ボタンの状態が更新されます。

## 戻り値

戻り値は利用されません。
