# 이모지 삽입 명령

## 요약

Windows 이모지 패널을 열어 이모지, 카오모지 및 기호를 삽입합니다.

## 설명

커서 위치에서 Windows 이모지 패널(Windows 로고 키 + 마침표로 여는 패널과 같은 패널)을 엽니다. 패널에서 선택한 이모지, 카오모지 및 기호는 커서 위치에 텍스트로 삽입됩니다. GIF와 기타 이미지는 삽입할 수 없습니다. 이 명령은 Windows 10 버전 1709 이상에서 사용할 수 있으며, 문서가 읽기 전용일 때는 사용할 수 없습니다.

## 실행하는 방법

- 기본 메뉴: **삽입** \> **이모지 삽입**
- [모든 명령](../tools/all_commands): **삽입** \> **이모지 삽입**
- 도구 모음: ![이모지 삽입](../../images/insert_emoji.webp)
- 상태 표시줄: 없음
- 기본 바로 가기 키: 없음
- 기본 바로 가기 키 (Mac): ⌃⌘Space

## 플러그인 명령 ID

```
EEID_INSERT_EMOJI (23294)
```

## 매크로

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(23294);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 23294
```
