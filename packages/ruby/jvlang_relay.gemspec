Gem::Specification.new do |s|
  s.name        = "jvlang_relay"
  s.version     = "0.2.0"
  s.summary     = "Zero-dependency read-only CLI to verify 775 LLM API relay daily uptime (jvlangai.com)"
  s.authors     = ["Jvlang AI"]
  s.homepage    = "https://jvlangai.com/alive"
  s.license     = "MIT"
  s.files       = ["bin/jvlang-relay"]
  s.executables = ["jvlang-relay"]
  s.required_ruby_version = ">= 3.0"
end
