# 支持的文件类型

EmEditor能打开并编辑文本文件，用Unicode，Unicode big endian，UTF-8，UTF-7，波罗的海文，中欧，简体中文，繁体中文，西里尔文，希腊文，日文(Shift-JIS)，日文(EUC)，韩文，泰文，土耳其文，越南文，西欧文，或任何其他在Windows上可用的编码。

您想要使用的编码可以在**自定义**对话框的[**文件编码**页面](../../dlg/customize/encodings/index)中添加。

换行标记可以是仅仅回车符(CR)，换行符(LF)，或回车和换行符(CR+LF)。

## 备注

- 您能编辑Unicode文本文件，但是对于书写方式是从右到左的语言，例如阿拉伯语以及希伯来语，被编辑时可能出现失误。不是所有的Uniocode控制字符都支持。
- 您能编辑Unicode文本文件，但这取决于字体。一些显示字符没有被支持。您需要选择适合您要使用的语言的字体。
- 当一个文件包含 [空字符](../../glossary/nullcharacter) 时， [空字符](../../glossary/nullcharacter) 会被转换成空格。
