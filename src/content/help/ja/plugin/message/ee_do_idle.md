# EE\_DO\_IDLE

ツール バー、タイトル、タブなどの表示更新を行います。このメッセージを直接送るか、または
[Editor\_DoIdle インライン関数](../macro/editor_doidle) を使うことができます。

```cpp
EE_DO_IDLE
wParam = (WPARAM) (BOOL) bResetTab;
lParam = (LPARAM) 0;
```

## パラメーター

`bResetTab`

タブをリセットします。

## 戻り値

戻り値は利用されません。

## バージョン

Version 5.00 以上で利用できます。
