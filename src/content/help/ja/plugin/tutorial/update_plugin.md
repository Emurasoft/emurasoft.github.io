# 古いプラグインを更新する (チュートリアル)

古いバージョンの EmEditor 用のプラグインは、多くの場合、わずかな変更だけで使用できるようになります。 {{win}}

## x64 用にビルドする

Windows 版の EmEditor は、Version 25.2 以降、64 ビット版のみです。32 ビット版のプラグインを読み込むことはできません。ソース コードがない場合は、作成者に 64 ビット版を依頼してください。

1. 現在のバージョンの Visual Studio でプロジェクトを開き、プロジェクトを更新します。
2. [プラグイン ライブラリ](https://github.com/Emurasoft/emeditor-plugin-library)から、最新の `plugin.h`、`etlframe.h`、`exports.def` の各ファイルをプロジェクトにコピーします。
3. **構成マネージャー**で、プラットフォーム **x64** を追加します。
4. [最初のページ](first_plugin)を見て、プロジェクトの設定を比較します。
5. プラグインをビルドし、エラーを修正します。

## エラーと修正方法

| コンパイラーのメッセージ | 修正方法 |
| --- | --- |
| C2664: `POINT *` から `POINT_PTR *` へ変換できません | 文書内の位置には、[`POINT_PTR`](../structure/point_ptr) を使用します。 |
| C2664: `SIZE *` から `SIZE_PTR *` へ変換できません | [`SIZE_PTR`](../structure/size_ptr) を使用します。 |
| C2039: `cb`: `_GET_LINE_INFO` のメンバーではありません | `cch` を使用します。これは、文字数で表したバッファーのサイズです。 |
| C2065: `EVENT_LANGUAGE`: 定義されていない識別子です | `EVENT_UI_CHANGED` を使用します。 |
| C2065: `LFI_USE_TEMP_FILE`: 定義されていない識別子です | `LFI_USE_DISK_MODE` を使用します。 |
| C2065: `GWL_USERDATA`: 定義されていない識別子です | `GetWindowLongPtr`、`SetWindowLongPtr`、`GWLP_USERDATA` を使用します。 |
| C2039: `UserMessage`: `CMyFrame` のメンバーではありません | この関数をクラスに追加します。`UseDroppedFiles`、`DisableAutoComplete`、`PreTranslateMessage` の場合も同じです。クラスに必要なすべての関数については、[フレームワークの関数](../framework/index)を参照してください。 |
| C2039: `_USE_CUSTOM_BAR`: `CMyFrame` のメンバーではありません | この定数を `enum` に追加します。[CETLFrame 内部で必要なメンバー変数](../member_variables/index)を参照してください。 |
| C3861: `Editor_Insert`: 識別子が見つかりませんでした | 末尾に `W` が付く関数を使用します。この場合は `Editor_InsertW` です。 |

## 無視してはいけない警告

| 警告 | 意味 |
| --- | --- |
| C4244、C4267 | 行数を `int` に代入する場合など、64 ビットの数値を 32 ビットの変数に代入しています。`UINT_PTR` または `LONG_PTR` を使用してください。 |
| C4302、C4311、C4312 | ポインターまたはハンドルを 32 ビットの変数に代入しています。プラグインが異常終了する原因になります。`LONG_PTR` を使用してください。 |

## 新しい関数を使用する

- 文字列は Unicode です。末尾に `W` が付く関数と、`TCHAR` の代わりに `WCHAR` を使用してください。
- `Editor_FindReplace` は、以前の複数の関数に代わるもので、一致した数を返します。
- `EI_GET_BAR_TEXT_COLOR` などのコマンドを使用すると、ウィンドウの色をテーマに合わせることができます。[ダーク モードと高解像度に対応する (チュートリアル)](dark_mode)を参照してください。
- 各バージョンで追加された関数の一覧は、[バージョン別の新しい関数](../versions)にあります。

## 関連項目

- [最初のプラグインを作成する (チュートリアル)](first_plugin)
- [プラグインが動作しない場合は (チュートリアル)](troubleshoot)
- [プラグインをほかの人と共有する (チュートリアル)](share)
