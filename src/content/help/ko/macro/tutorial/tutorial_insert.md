# 문자 삽입 (튜토리얼)

매크로로 문자를 삽입하려면 [**Text 속성**](../selection/selection_text)을 사용합니다. 튜토리얼 파일을 다음과 같이 수정합니다.

### \[JavaScript\]

```javascript
document.selection.Text = "EmEditor supports macros.";
document.selection.NewLine();
document.selection.Text = "\tEmEditor is a text editor.";
```

### \[VBScript\]

```vbscript
document.selection.Text = "EmEditor supports macros."
document.selection.NewLine
document.selection.Text = Chr(9) & "EmEditor is a text editor."
```
두 번째 줄에 추가한 [NewLine 메서드](../selection/selection_newline)는 커서 위치에 개행 문자를 삽입합니다.

세 번째 줄의 코드는 문자열의 시작 부분에 탭 문자를 삽입합니다. 탭 문자는 JavaScript에서는 "\\t", VBScript에서는 Chr(9)로 나타냅니다. VBScript 상수 vbTab을 탭 문자로 사용할 수도 있습니다.

다음 표는 두 스크립트 언어에서 자주 사용하는 이스케이프 시퀀스입니다.

### \[JavaScript\]

|  |  |  |
| --- | --- | --- |
| \\b | \\u0008 | 백스페이스. |
| \\t | \\u0009 | 가로 탭. |
| \\n | \\u000a | 개행 문자. |
| \\f | \\u000c | 폼 피드. |
| \\r | \\u000d | 캐리지 리턴. |
| \\" | \\u0022 | 큰따옴표. |
| \\' | \\u0027 | 작은따옴표. |
| \\\\ | \\u005c | 백슬래시. |
| \\xXX |  | 두 자리 16진수로 지정한 인코딩의 Latin-1 문자. |
| \\uXXXX |  | 네 자리 16진수로 지정한 인코딩의 유니코드 문자. |

### ![참조 링크 아이콘](../../images/g.webp) 참조:  [JScript \ 특수 문자 (Microsoft MSDN 라이브러리)](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Lexical_grammar\#String_literals)

### \[VBScript\]

|  |  |  |
| --- | --- | --- |
| vbCr | Chr(13) | 캐리지 리턴. |
| vbCrLf | Chr(13) & Chr(10) | 캐리지 리턴 + 개행 문자 조합. |
| vbFormFeed | Chr(12) | 폼 피드. |
| vbLf | Chr(10) | 개행 문자. |
| vbNewLine | Chr(13) & Chr(10) 또는 Chr(10) | 플랫폼별 개행 문자. Windows에서는 vbCrLf와 같습니다. |
| vbTab | Chr(9) | 가로 탭. |
| vbVerticalTab | Chr(11) | 세로 탭. |

### ![참조 링크 아이콘](../../images/g.webp) 참조:  [VBScript \ 문자열 상수 (Microsoft MSDN 라이브러리)](https://docs.microsoft.com/en-us/previous-versions/windows/internet-explorer/ie-developer/scripting-articles/hh277t8e(v=vs.84))

## 팁

줄 끝은 \\r(CR)과 \\n(LF)의 조합으로 끝납니다. CR과 LF는 구별하여 사용하십시오. 예를 들어 다음과 같이 작성하면

```javascript
document.selection.Text = "\n";
```

LF만 삽입되며, 이는 Windows의 줄 끝 규칙이 아닙니다. EmEditor에서 RETURN 키를 누르면 EmEditor는 해당 줄에서 사용하는 줄 끝(CR만, LF만 또는 CR+LF)을 삽입합니다. RETURN 키를 누를 때와 같은 동작을 원하면 **[NewLine 메서드](../selection/selection_newline)** 또는 [**writeln 메서드**](../document/document_writeln)를 사용하는 것이 좋습니다.
