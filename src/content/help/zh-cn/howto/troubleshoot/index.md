# 如果 EmEditor 无法正常工作

## 请先尝试以下方法

1. 关闭 EmEditor，然后重新启动。
2. 将 EmEditor [更新](../update/index)到最新版本。你遇到的问题可能已在新版本中解决。请参阅[版本历史记录](../../history/index)。
3. 如果你更改过设置，请在相应的设置页面上点击 **重置**。

## 如果 EmEditor 运行缓慢或意外关闭

原因可能是插件或其他程序。

1. 在 **插件** 菜单上选择 [**自定义插件**](../../cmd/tools/customize_plug_ins)，取消勾选所有复选框，然后点击 **确定**。
2. 如果问题得到解决，请逐个勾选复选框，找出有问题的插件。
3. 关闭在其他程序内部起作用的程序，例如剪贴板工具或翻译工具，然后重试。

如果只有超大文件很慢，请参阅[以快速查看模式打开和编辑超大文件](../file/file_fast_view)。

如果 EmEditor 询问是否发送报告，请发送。这有助于我们找出原因。

## 如果设置与预期不同

- 许多设置属于配置。请检查文档使用的是哪个[配置](../customize/config_select)。
- 项目可以有自己的设置。请参阅[使用项目的设置 (EditorConfig)](../customize/editorconfig)。
- 要恢复所有原始设置，请参阅[备份、迁移或重置设置](../customize/config_backup)。

## 其他问题

| 问题 | 请参阅 |
| --- | --- |
| 字符显示不正确 | [更改文件的编码](../file/file_encoding) |
| 无法在文档中输入 | [防止更改文档](../edit/edit_readonly) |
| 无法保存文件 | [在受保护的文件夹中保存文件](../file/file_protected) |
| 误关闭了文件 | [重新打开已关闭的文件](../file/file_reopen) |
| 文件不是文本文件 | [查看或编辑二进制文件](../file/file_binary) |
| 搜索找不到你能看到的文本 | [查找不可见字符](../search/search_invisible) |
| 菜单或工具栏不见了 | [自定义工具栏](../view/view_toolbar) |
| EmEditor 无法连接到互联网 | [使用代理服务器](../customize/usage_proxy) |
| 表情符号不是彩色的，或文字不清晰 | [以彩色显示表情符号并使文本更清晰](../view/view_rendering) |
| 文件资源管理器中没有 **用 EmEditor 编辑** | [从文件资源管理器或任务栏打开 EmEditor](../customize/usage_explorer) |
| 找不到本帮助中介绍的某项功能 | [使用 EmEditor Free](../free/index) |

## 寻求帮助

1. 在 **帮助** 菜单上选择 [**关于EmEditor**](../../cmd/help/app_about)，然后记下版本。
2. 在 **帮助** 菜单上选择 [**发送反馈**](../../cmd/help/send_feedback)，或打开[支持页面](https://support.emeditor.com/zh-hans/)。
3. 写明版本、你进行的操作以及出现的问题。附上屏幕截图也会有帮助。

发送文件之前，请删除其中的个人数据。

## 另请参阅

- [更新或卸载 EmEditor](../update/index)
- [安装和注册指南](../registration/index)
