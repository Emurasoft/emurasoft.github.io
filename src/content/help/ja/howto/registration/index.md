# インストールおよび登録ガイド

EmEditor は、いくつかの方法でインストールおよび登録できます。お使いの環境に合った方法を選択し、該当する項目の手順に従ってください。このページでは、EmEditor for Windows について説明します。Mac については、[EmEditor for Mac](../mac/index) と [EmEditor for Mac を登録するには](../mac/mac_registration)を参照してください。

| 方法 | インストールの単位 | 更新 | 対象 |
|---|---|---|---|
| Microsoft Store | ユーザーごと | 自動 | すぐに使い始めたい方 |
| ユーザーごとのインストール | ユーザーごと | 自動 | パワー ユーザー |
| コンピューターごとのインストール | コンピューターごと | 手動 | IT 管理者 |
| [ポータブル版](../portable/index) | なし | 手動 | USB ドライブで使いたい方 |

## Microsoft Store (ユーザーごと)

EmEditor を使い始める最も簡単な方法です。個人のユーザーにお勧めします。

1. [Microsoft Store の EmEditor のページ](https://apps.microsoft.com/detail/9nblggh537df)を開いて、インストールします。
2. 無料試用版を使用します。試用期間が終わると、サブスクリプションを購入できる Microsoft Store に案内されます。

- 新しいバージョンが公開されると、EmEditor は自動的に更新されます。

## ユーザーごとのインストール

現在の Windows ユーザーだけに EmEditor をインストールします。エムソフトから直接ダウンロードしたい個人のユーザー向けの方法です。

1. [ダウンロード ページ](https://jp.emeditor.com/download/)から `emeditor64.appinstaller` をダウンロードします。
2. `emeditor64.appinstaller` を実行して、現在のユーザーに EmEditor をインストールします。
3. [EmEditor のサブスクリプションを購入](https://jp.emeditor.com/buy/)します。
4. EmEditor の \[ヘルプ\] メニューの \[登録情報\] を選択し、\[サインイン/登録キーを入力\] をクリックします。
5. \[製品登録\] ダイアログ ボックスで、次のいずれかを行います。
   - \[登録キーを入力\] を選択し、メールで届いた登録キーを入力します。
   - \[サインイン\] を選択し、エムソフト カスタマー センターのアカウントでサインインします。

備考

- 新しいバージョンが公開されると、EmEditor は自動的に更新されます。
- ライセンスの登録を解除するには、\[ヘルプ\] メニューの \[登録情報\] を使用します。

## コンピューターごとのインストール

コンピューター全体に EmEditor をインストールし、同じ Windows のすべてのユーザーが使用できるようにします。ライセンスはコンピューターごとに登録されるため、1 台のコンピューターにつき 1 回の登録で済みます。IT 管理者向けの方法です。

1. [ダウンロード ページ](https://jp.emeditor.com/download/)の **その他のダウンロード方法** から、最新の `.msix` インストーラーをダウンロードします。[エムソフト カスタマー センター](https://support.emeditor.com/ja/account/downloads)からも、最新のインストーラーを入手できます。
2. **管理者権限の PowerShell** で次のコマンドを実行し、すべてのユーザーにパッケージをプロビジョニングします。

```powershell
Add-AppxProvisionedPackage -PackagePath path\to\emed64_x.x.x.msix -Online -SkipLicense
```

3. [EmEditor のサブスクリプションを購入](https://jp.emeditor.com/buy/)します。
4. 次の[コマンド](../file/file_commandline)を実行して、コンピューターにライセンスを登録します。前の手順により、`emeditor.exe` は `PATH` から実行できるようになっています。ユーザー アカウント制御 (UAC) のメッセージが表示されたら許可してください。これにより、EmEditor が登録データを `HKEY_LOCAL_MACHINE\SOFTWARE\EmSoft\EmEditor v3\Common` に書き込めるようになります。

```powershell
emeditor /register /regname "Your Name" /regemail "example@example.com" /regkey "Registration Key" /reglabel "Device label"
```

5. VM イメージを展開する場合は、この時点で VM のスナップショットを作成できます。この手順で作成したスナップショットから EmEditor を使い始めても問題ありません。
6. レジストリに保存された登録トークンは、1 年後に期限切れになります。さらに 1 年更新するには、`emeditor /registerrenew` を実行します。EmEditor を更新するたびに、このコマンドを実行することをお勧めします。

備考

- ユーザーが Windows にサインインすると、そのユーザーに EmEditor が自動的にプロビジョニングされます。ユーザーの設定は、各ユーザーのレジストリに保存されます。
- ユーザーが EmEditor を起動すると、コンピューター全体のレジストリから登録データが読み込まれるため、ユーザーごとの登録は不要です。
- コンピューターごとにインストールした EmEditor は、自動的に更新されません。更新するには、新しい `.msix` インストーラーを使用して手順 2 を繰り返します。
- ライセンスの登録を解除するには、`emeditor /unregister` を使用します。

## 関連項目

- [ポータブル版を使用するには](../portable/index)
- [サブスクリプションを購入してサインインするには](../stripe_sign_in/index)
- [EmEditor を更新またはアンインストールするには](../update/index)
- [ライセンスを別のコンピューターに移すには](../license_move/index)
- [EmEditor Free を使用するには](../free/index)
