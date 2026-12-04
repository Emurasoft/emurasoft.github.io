# 중국어 번체 글꼴로 표시 명령

## 요약

중국어 번체 글꼴로 텍스트를 표시합니다.

## 설명

글꼴 범주에서 중국어 번체 글꼴을 선택합니다.
글꼴 범주에 있는 글꼴은 [**글꼴 사용자 지정** 대화 상자](../../dlg/properties/font/index) 에서
지정할 수 있습니다. 글꼴 범주의 변경은 열린 파일의 인코딩을 변경하지 않습니다.
인코딩을 변경하고 파일을 다시로드 하고 싶은 경우,
[**다시로드할 인코딩** (여러 항목) 명령](../file/file_reload_defined) 을 선택합니다.

## 실행하는 방법

- 기본 메뉴: **보기** \> **글꼴 범주** \> **중국어 번체**
- [모든 명령](../tools/all_commands): **보기** \> **글꼴** \> **글꼴 범주** \> **중국어 번체**
- 도구 모음: ![중국어 번체 글꼴](../../images/fontpopup.webp)
(화살표 위)\> **글꼴 범주** \> **중국어 번체**
- 상태 표시줄: 없음
- 기본 바로 가기 키: 없음

## 플러그인 명령 ID

```
EEID_CHARSET_CHINESE_TRADITIONAL (8709)
```

## 매크로

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(8709);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 8709
```
