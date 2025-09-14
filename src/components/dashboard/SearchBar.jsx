import React, { useState } from 'react';
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { createPageUrl } from "@/utils";

export default function SearchBar({ onSearch }) {
  const [query, setQuery] = useState("");
  const navigate = useNavigate();

  const handleSearch = () => {
    if (query.trim()) {
      navigate(createPageUrl(`Categories?search=${encodeURIComponent(query)}`));
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  return (
    <div className="relative mb-8">
      <div className="flex gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
          <Input
            placeholder="What broke? (e.g., 'leaky faucet', 'light switch')"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyPress={handleKeyPress}
            className="pl-10 bg-gray-800 border-gray-700 text-white placeholder-gray-400 text-lg py-3"
          />
        </div>
        <Button
          onClick={handleSearch}
          className="bg-cyan-500 hover:bg-cyan-600 text-white px-6"
        >
          Search
        </Button>
      </div>
    </div>
  );
}