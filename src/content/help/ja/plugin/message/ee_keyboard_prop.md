# EE\_KEYBOARD\_PROP

指定したコマンド ID と構成のキーボード プロパティを表示します。このメッセージを直接送るか、または [Editor\_KeyboardProp インライン関数](../macro/editor_keyboardprop) を使うことができます。

```cpp
EE_KEYBOARD_PROP
wParam = (WPARAM)(UINT)nCmdID;
lParam = (LPARAM)(LPCWSTR)pszConfigName;
```

## パラメーター

`nCmdID`

キーボード プロパティで最初に選択するコマンド ID を指定します。

`pszConfigName`

EmEditor が表示するキーボード プロパティの構成を指定します。NULL を指定すると、すべての構成のキーボードの設定が表示されます。

## 戻り値

キーボード プロパティで OK を選択すると TRUE を返します。キャンセルを選択すると FALSE を返します。

## バージョン

EmEditor Version 7.00 以上で利用できます。
