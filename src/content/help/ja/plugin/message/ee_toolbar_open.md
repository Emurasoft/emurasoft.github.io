# EE\_TOOLBAR\_OPEN

カスタム ツール バーを開きます。このメッセージを直接送るか、または [Editor\_ToolbarOpen インライン関数](../macro/editor_toolbaropen) を使うことができます。

```cpp
EE_TOOLBAR_OPEN
wParam = 0;
lParam = (LPARAM) (TOOLBAR_INFO*) pToolbarInfo;
```

## パラメーター

`pToolbarInfo`

[TOOLBAR\_INFO 構造体](../structure/toolbar_info) へのポインターを指定します。

## 戻り値

成功すると、カスタム ツール バー ID を返します。失敗すると 0 を返します。

## バージョン

EmEditor Professional Version 7.00 以上で利用できます。
