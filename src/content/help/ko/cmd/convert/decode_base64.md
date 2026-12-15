# Base64를 일반 텍스트로 (현재 인코딩) 명령

## 요약

현재 인코딩을 사용하여 선택된 Base64 인코딩 텍스트를 일반 텍스트로 디코딩합니다.

## 설명

선택한 Base64 인코딩 텍스트를 현재 인코딩을 사용하여 일반 텍스트로 디코딩합니다.

선택 영역이 없으면 EmEditor가 문서 전체를 선택할지 묻습니다.

## 실행하는 방법

- 기본 메뉴: **변환** \> **인코드/디코드** \> **Base64를 일반 텍스트로 (현재 인코딩)**
- [모든 명령](../tools/all_commands): **변환** \> **인코드/디코드** \> **Base64를 일반 텍스트로 (현재 인코딩)**
- 도구 모음: 없음
- 상태 표시줄: 없음
- 기본 바로 가기 키: 없음

## 플러그인 명령 ID

```
EEID_DECODE_BASE64 (3939)
```

## 매크로

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(3939);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 3939
```
