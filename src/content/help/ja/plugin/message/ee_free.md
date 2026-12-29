# EE\_FREE

指定するプラグインを解放します。このメッセージを直接送るか、または [Editor\_Free インライン関数](../macro/editor_free) を使うことができます。通常、EmEditorのプラグイン設定ダイアログ ボックスで使用されます。

EmEditor は、プラグインの参照数を確認しません。他のプラグインが使用している可能性がある場合は、先に [EE\_GET\_REF](ee_get_ref) で参照数を確認してください。プラグインが自分自身を解放してはいけません。

```cpp
EE_FREE
wParam = 0;
lParam = (LPARAM)(ATOM)atom;
```

## パラメーター

`atom`

プラグインのファイル名 (たとえば `WordCount.dll`) のグローバル アトム (`GlobalAddAtom`) を指定します。プラグインが PlugIns フォルダーの直下にない場合は、このフォルダーからの相対パスを使用します。

## 戻り値

プラグインの解放に成功したら TRUE を返します。失敗すると FALSE を返します。
