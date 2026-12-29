# EE\_HELP

指定するヘルプのページを表示します。このメッセージを直接送るか、または [Editor\_Help インライン関数](../macro/editor_help) を使うことができます。

```cpp
EE_HELP
wParam = 0
(LPCWSTR)lParam = szPageURL
```

## パラメーター

`szPageURL`

表示するヘルプのページのパスを、`plugin/index.html` のように、ヘルプの最上位からの相対パスで指定します。完全な URL は使用できません。NULL を指定すると、ヘルプの最初のページを表示します。

## 戻り値

戻り値は利用されません。

## バージョン

EmEditor Version 7.00 以上で利用できます。
