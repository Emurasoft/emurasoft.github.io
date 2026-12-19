# 字典命令

## 摘要

选择该字典来检查拼写（多个项目）。

## 说明

选择该字典来检查拼写。Windows 版 EmEditor 附带美国英语字典。其他字典可以从 [OpenOffice.org wiki](https://wiki.openoffice.org/wiki/Dictionaries) 下载。

### 添加字典

字典的 `.dic` 和 `.aff` 文件的名称必须相同，例如 `de_DE.dic` 和 `de_DE.aff`。复制位置取决于 EmEditor 的版本：

- **旧安装程序（MSI）版和便携版**：将文件复制到 EmEditor 文件夹的 **Dictionaries** 子文件夹中。对于旧安装程序版，通常为 `%LOCALAPPDATA%\Programs\EmEditor\Dictionaries`。
- **商店版和 MSIX 版**：安装文件夹受 Windows 保护，因此请使用您自己的文件夹：
  1. 创建一个文件夹（例如 `C:\Dictionaries`），并将文件复制到其中。文件夹路径请仅使用英文字母和数字。
  2. 关闭 EmEditor，运行注册表编辑器，然后打开 `HKEY_CURRENT_USER\Software\EmSoft\EmEditor v3\Common`。
  3. 新建一个名为 `DicFolder` 的字符串值，并将其设置为该文件夹的路径。
  4. 重新启动 EmEditor。此后，EmEditor 只使用该文件夹中的字典。要恢复使用附带的字典，请删除 `DicFolder` 值。

## 运行方法

- 默认菜单: **编辑** \> **拼写检查** \> **字典** \> **(字典)**
- [所有命令](../tools/all_commands): **编辑** \> **拼写检查** \> **字典** \> **(字典)**
- 工具栏: 无
- 状态栏: 无
- 默认快捷键: 无

## 插件命令ID

```
From EEID_SELECT_DICTIONARY through EEID_SELECT_DICTIONARY + 255 (from 22016 through 22016 + 255)
```

## 宏

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(22016 + i);  // i 是一个从 0 到 255 的整数
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 22016 + i  ' i 是一个从 0 到 255 的整数
```
