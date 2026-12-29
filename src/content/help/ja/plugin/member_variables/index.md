# CETLFrame 内部で必要なメンバー変数

CETLFrame のこれらのメンバー変数は、プラグインの名前やアイコンなど、プラグインに関する情報を EmEditor に知らせます。フレームワーク (etlframe.h) で使用されない \_MAX\_EE\_VERSION、\_MIN\_EE\_VERSION、\_SUPPORT\_EE\_STD を除き、すべて定義しないとプラグインをコンパイルできません。名前が \_ID で始まる変数には、リソースの ID が必要です。

| 識別子 | 説明 |
| --- | --- |
| \_IDS\_NAME | \[プラグインの設定\] ダイアログ ボックスに名前として表示されます。 |
| \_IDS\_MENU | \[プラグイン\] メニューに表示されます。 |
| \_IDS\_STATUS | プラグイン ツール バーのツール チップとステータス バーに表示されます。 |
| \_IDS\_VER | \[プラグインの設定\] ダイアログ ボックスにバージョンとして表示されます。 |
| \_USE\_LOC\_DLL | ローカライズされたリソースを読み込む場所を指定します。LOC\_USE\_PLUGIN\_DLL (0): プラグイン DLL 内のリソース。LOC\_USE\_LOC\_DLL (1): 多言語リソース用の独立した DLL。これらの DLL はプラグインの mui サブフォルダーに置かれます。LOC\_USE\_EMEDLOC\_DLL (2): EmEditor の言語 DLL (emedloc.dll)。 |
| \_IDB\_BITMAP | 16色、16x16 ピクセル。すべての色数とサイズの既定のアイコンとして使用されるビットマップです。万一 EmEditor がアイコンをロードしない場合は、ペイントでエクスポートしてみてください。次のアイコン イメージは異なるツール バーの設定で最適に表示するために使用されます。 |
| \_IDB\_16C\_24 | 16色、24x24 ピクセル。 |
| \_IDB\_TRUE\_16\_DEFAULT | True Color (24 または 32 ビット)、16x16 ピクセル。 |
| \_IDB\_TRUE\_16\_HOT | True Color、16x16 ピクセル。このイメージはカーソルがアイコンの上に置かれた時に表示されます。 |
| \_IDB\_TRUE\_16\_BW | True Color、16x16 ピクセル、モノクロ。プラグインが無効の時に表示されます。 |
| \_IDB\_TRUE\_24\_DEFAULT | True Color、24x24 ピクセル。 |
| \_IDB\_TRUE\_24\_HOT | True Color、24x24 ピクセル。このイメージはカーソルがアイコンの上に置かれた時に表示されます。 |
| \_IDB\_TRUE\_24\_BW | True Color、24x24 ピクセル、モノクロ。プラグインが無効の時に表示されます。 |
| \_MASK\_TRUE\_COLOR | True Colorのアイコンで透明になる色。RGB(r,g,b) の形式でこの値を指定してください。 |
| \_ALLOW\_OPEN\_SAME\_GROUP | ファイルを同じグループ内で開くことを許す場合に TRUE。 |
| \_ALLOW\_MULTIPLE\_INSTANCES | プラグインが複数インスタンスをサポートする場合に TRUE。プラグインが 2 個以上のフレームで同時に動作することが許される場合には、このメッセージは TRUE を返す必要があります。複数インスタンスが実行している間、グローバル変数は共有されることに注意してください。 |
| \_MAX\_EE\_VERSION | 対応するもっとも新しい EmEditor のバージョン番号 \* 1000。EmEditor では使用されません。 |
| \_MIN\_EE\_VERSION | 対応するもっとも古い EmEditor のバージョン番号 \* 1000。EmEditor では使用されません。 |
| \_SUPPORT\_EE\_PRO | EmEditor Professional をサポートする場合に TRUE。EmEditor では使用されません。 |
| \_SUPPORT\_EE\_STD | EmEditor Standard をサポートする場合に TRUE。EmEditor では使用されません。 |
| \_USE\_CUSTOM\_BAR | プラグインがカスタム バーを表示する場合に TRUE。この場合、プラグインは[\[カスタム バー オプション\]](../../cmd/window/pane_menu) メニューに他のバーと一緒に表示されます。 |
