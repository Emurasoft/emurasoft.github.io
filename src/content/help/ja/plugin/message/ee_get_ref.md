# EE\_GET\_REF

指定するプラグインの参照数を返します。このメッセージを直接送るか、または [Editor\_GetRef インライン関数](../macro/editor_getref) を使うことができます。通常、EmEditorのプラグイン設定ダイアログ ボックスで使用されます。

```cpp
EE_GET_REF
wParam = 0;
lParam = (LPARAM)(ATOM)atom;
```

## パラメーター

`atom`

プラグインのファイル名 (たとえば `WordCount.dll`) のグローバル アトム (`GlobalAddAtom`) を指定します。プラグインが PlugIns フォルダーの直下にない場合は、このフォルダーからの相対パスを使用します。

## 戻り値

指定するプラグインの参照数を返します。戻り値が 0 以下の場合は、安全に、指定するプラグインを EmEditor からアンロードできることを示します。
