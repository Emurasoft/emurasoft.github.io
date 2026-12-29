# Editor\_ToolbarOpen

カスタム ツール バーを開きます。このインライン関数を使うか、または [EE\_TOOLBAR\_OPEN メッセージ](../message/ee_toolbar_open) を直接送ることができます。

```cpp
UINT Editor_ToolbarOpen( HWND hwnd, TOOLBAR_INFO* pToolbarInfo );
```

## パラメーター

`hwnd`

EmEditor ビューまたはフレームのウィンドウ ハンドルを指定します。

`pToolbarInfo`

[TOOLBAR\_INFO 構造体](../structure/toolbar_info) へのポインターを指定します。

## 戻り値

成功すると、カスタム ツール バー ID を返します。失敗すると 0 を返します。

## 例

使用例については、[カスタム ツール バーを作成する (チュートリアル)](../tutorial/toolbar)を参照してください。

## バージョン

EmEditor Professional Version 7.00 以上で利用できます。
