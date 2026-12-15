# 열기 명령

## 요약

기존 파일을 엽니다.

## 설명

이 명령은 **열기** 대화 상자를 표시하며, EmEditor에서 열 파일을 선택할 수 있습니다. 일반적으로 파일은 새 탭에서 열립니다. 그러나 현재 탭이 제목 없음이고 문자가 입력되지 않았으면 파일은 현재 탭에서 열립니다. 항상 현재 탭에서 새 파일을 열려면 [**닫은 후 열기** 명령](file_close_open)을 사용하십시오.

## 실행하는 방법

- 기본 메뉴: **파일** \> **열기**
- [모든 명령](../tools/all_commands): **파일** \> **열기** \> **열기**
- 도구 모음: ![열기 버튼](../../images/fileopen.webp)
- 상태 표시줄: 없음
- 기본 바로 가기 키: CTRL+O
- 기본 바로 가기 키 (Mac): ⌘O

## 플러그인 명령 ID

```
EEID_FILE_OPEN (4097)
```

## 매크로

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4097);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4097
```
