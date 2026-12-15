# 다시 변환 명령 {{win}}

## 요약

재변환을 지원하는 IME를 사용하여 선택 영역을 다시 변환합니다.

## 설명

일본어 IME 등 재변환을 지원하는 입력기(IME)를 사용하여 이미 변환된 텍스트를 다시 변환합니다.

## 실행하는 방법

- 기본 메뉴: **변환** \> **다시 변환**
- [모든 명령](../tools/all_commands): **변환** \> **다시 변환**
- 도구 모음: 없음
- 상태 표시줄: 없음
- 기본 바로 가기 키: 없음 (일반적으로 IME 설정에서 일본어 키보드의 **변환** 키를 사용할 수 있습니다.)

## 플러그인 명령 ID

```
EEID_RECONVERT (4199)
```

## 매크로

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4199);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4199
```
