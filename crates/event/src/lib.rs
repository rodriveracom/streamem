use serde::{Deserialize, Serialize};

/// The event body is independent of the access domain of its transport topic.
#[derive(Debug, Clone, PartialEq, Eq, Serialize, Deserialize)]
#[serde(deny_unknown_fields)]
pub struct EventV1 {
    pub id: String,
    pub collections: Vec<String>,
    #[serde(rename = "type")]
    pub event_type: String,
    pub actor: String,
    pub timestamp: chrono::DateTime<chrono::Utc>,
    pub content: String,
    pub references: Vec<Reference>,
    pub source: Source,
}

#[derive(Debug, Clone, PartialEq, Eq, Serialize, Deserialize)]
pub struct Reference {
    pub relation: String,
    pub event_id: String,
}

#[derive(Debug, Clone, PartialEq, Eq, Serialize, Deserialize)]
pub struct Source {
    pub repo: String,
    pub commit: String,
    pub path: String,
    /// Inclusive, one-based first and last lines in the cited revision.
    pub lines: [u32; 2],
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn preserves_wire_fields_and_rejects_writer_domain() {
        let mut wire = serde_json::json!({
            "id": "decision-12", "collections": ["atlas"], "type": "decision",
            "actor": "editor", "timestamp": "2026-01-04T12:00:00Z", "content": "Use blue ink.",
            "references": [{"relation": "supersedes", "event_id": "decision-9"}],
            "source": {"repo": "atlas", "commit": "ab12", "path": "notes.md", "lines": [2,4]}
        });
        let event: EventV1 = serde_json::from_value(wire.clone()).unwrap();
        assert_eq!(serde_json::to_value(event).unwrap(), wire);
        wire["domain"] = "other".into();
        assert!(serde_json::from_value::<EventV1>(wire).is_err());
    }
}
