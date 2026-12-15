# 이진 파일을 Base64로 명령

## 요약

이진 파일을 Base64로 인코딩합니다.

## 설명

파일을 지정하라는 메시지를 표시하고, 그 파일을 Base64 인코딩으로 인코딩하여 결과를 커서 위치에 삽입합니다. 선택 영역이 있으면 결과가 선택 영역을 대체합니다.

## 실행하는 방법

- 기본 메뉴: **변환** \> **인코드/디코드** \> **이진 파일을 Base64로**
- [모든 명령](../tools/all_commands): **변환** \> **인코드/디코드** \> **이진 파일을 Base64로**
- 도구 모음: 없음
- 상태 표시줄: 없음
- 기본 바로 가기 키: 없음

## 플러그인 명령 ID

```
EEID_ENCODE_BASE64_BINARY (3944)
```

## 매크로

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(3944);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 3944
```
