# 파일 내 바꾸기 (튜토리얼)

경로에 있는 지정한 파일 내의 문자열을 바꾸려면 [ReplaceInFiles 메서드](../editor/editor_replaceinfiles)를 사용합니다.

다음 예시는 HTML 파일의 `<H3> ... </H3>`을 `<H4> ... </H4>`로 바꾸는 방법을 보여 줍니다.

## \[JavaScript\]

```javascript
editor.ReplaceInFiles( "<H3>(.*?)</H3>", "<H4>\\1</H4>", "C:\\web\\*.htm", eeFindReplaceRegExp | eeReplaceBackup | eeFindReplaceIgnoreFiles, eeEncodingSystemDefault, "*.bak", "C:\\Backup" );
```

## \[VBScript\]

```vbscript
editor.ReplaceInFiles "<H3>(.*?)</H3>", "<H4>\1</H4>", "C:\web\*.htm", eeFindReplaceRegExp Or eeReplaceBackup Or eeFindReplaceIgnoreFiles, eeEncodingSystemDefault, "*.bak", "C:\Backup"
```
